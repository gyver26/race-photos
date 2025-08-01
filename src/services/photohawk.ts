import type { SearchParams, PhotoResult, SearchResultSummary } from "../App";

interface Gallery {
  guid: string;
  name: string;
  url: string;
  date: number;
  noItems: number;
}

interface GallerySearchResponse {
  total: number;
  hits: Gallery[];
}

interface PhotoSearchResult {
  photos?: {
    hits?: Array<{
      guid: string;
      name: string;
      previews: {
        xs: { location: string };
        sm: { location: string };
        md: { location: string };
        lg: { location: string };
        xl: { location: string };
      };
      text?: Array<{
        text: string;
        confidence: number;
      }>;
    }>;
    total: number;
  };
}

// Convert timestamp to date for comparison
// PhotoHawk timestamps are in milliseconds
const timestampToDate = (timestamp: number): Date => {
  return new Date(timestamp);
};

// Check if a gallery date is within +1/-1 day of target date
const isDateInRange = (
  galleryTimestamp: number,
  targetDate: string
): boolean => {
  try {
    const galleryDate = timestampToDate(galleryTimestamp);
    const target = new Date(targetDate);

    // Set time to midnight for accurate day comparison
    galleryDate.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(galleryDate.getTime() - target.getTime());
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    console.log(
      `Gallery date: ${galleryDate.toDateString()}, Target: ${target.toDateString()}, Diff: ${diffDays} days`
    );

    return diffDays <= 1;
  } catch (error) {
    console.warn("Error comparing dates:", error);
    return false;
  }
};

// Extract hostname from gallery URL for API calls
const extractHostname = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return "photohawk.com";
  }
};

// Extract slug from gallery URL
const extractSlug = (url: string): string => {
  const parts = url.split("/");
  return parts[parts.length - 1] || "";
};

export async function searchPhotos(
  params: SearchParams
): Promise<SearchResultSummary> {
  const { eventDate, eventName, bibNumber } = params;

  console.log("Starting search with params:", params);

  // Use backend URL from environment variable or fallback to localhost
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

  try {
    // Step 1: Search for galleries by event name
    const gallerySearchUrl = `${backendUrl}/api/galleries/search?text=${encodeURIComponent(
      eventName
    )}`;

    console.log("Searching galleries with URL:", gallerySearchUrl);

    const galleryResponse = await fetch(gallerySearchUrl);

    if (!galleryResponse.ok) {
      throw new Error(
        `Failed to search galleries: ${galleryResponse.statusText}`
      );
    }

    const galleryData: GallerySearchResponse = await galleryResponse.json();
    console.log(`Found ${galleryData.total} total galleries`);

    if (!galleryData.hits || galleryData.hits.length === 0) {
      console.log("No galleries found for search term");
      return {
        results: [],
        totalGalleriesSearched: 0,
        galleriesWithPhotos: 0,
      };
    }

    // Step 2: Filter galleries by date (±1 day)
    const relevantGalleries = galleryData.hits.filter((gallery) =>
      isDateInRange(gallery.date, eventDate)
    );

    console.log(
      `Found ${relevantGalleries.length} galleries within date range`
    );

    if (relevantGalleries.length === 0) {
      console.log("No galleries found within date range");
      return {
        results: [],
        totalGalleriesSearched: 0,
        galleriesWithPhotos: 0,
      };
    }

    // Step 3: Search each relevant gallery for the bib number
    const photoSearchPromises = relevantGalleries.map(
      async (gallery): Promise<PhotoResult | null> => {
        try {
          const hostname = extractHostname(gallery.url);
          const slug = extractSlug(gallery.url);

          console.log(
            `Searching gallery: ${gallery.name} (${slug}) on ${hostname}`
          );

          const searchPayload = {
            slug,
            groups: [{ selfie: null, text: bibNumber }],
            text: bibNumber,
            device: "desktop",
            format: "jpg",
            hostname,
          };

          // Use backend for photo search
          const searchUrl = `${backendUrl}/api/photos/search`;
          const requestOptions: RequestInit = {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(searchPayload),
          };

          const photoResponse = await fetch(searchUrl, requestOptions);

          if (!photoResponse.ok) {
            console.warn(
              `Failed to search gallery ${gallery.name}: ${photoResponse.statusText}`
            );
            return null;
          }

          const photoData: PhotoSearchResult = await photoResponse.json();
          console.log(
            `Gallery ${gallery.name}: ${
              photoData.photos?.hits?.length || 0
            } photos found`
          );

          if (photoData.photos?.hits && photoData.photos.hits.length > 0) {
            return {
              galleryName: gallery.name,
              galleryUrl: gallery.url,
              photos: photoData.photos.hits.map((photo) => ({
                url: photo.previews.xl.location, // Use xl (2400px) for full size
                thumbnail: photo.previews.sm.location, // Use sm (600px) for thumbnail
                bibNumber: bibNumber,
              })),
            };
          }

          return null;
        } catch (error) {
          console.warn(`Error searching gallery ${gallery.name}:`, error);
          return null;
        }
      }
    );

    // Wait for all gallery searches to complete
    const results = await Promise.all(photoSearchPromises);

    // Filter out null results (galleries with no matching photos or errors)
    const validResults = results.filter(
      (result): result is PhotoResult => result !== null
    );

    console.log(
      `Search completed. Found photos in ${validResults.length} of ${relevantGalleries.length} galleries`
    );

    return {
      results: validResults,
      totalGalleriesSearched: relevantGalleries.length,
      galleriesWithPhotos: validResults.length,
    };
  } catch (error) {
    console.error("Error in searchPhotos:", error);
    throw new Error(
      `Failed to search for photos: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
}
