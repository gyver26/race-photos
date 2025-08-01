import type { SearchResultSummary } from "../App";

interface PhotoResultsProps {
  searchResult: SearchResultSummary | null;
}

export default function PhotoResults({ searchResult }: PhotoResultsProps) {
  if (!searchResult || searchResult.results.length === 0) {
    return null;
  }

  const { results, totalGalleriesSearched, galleriesWithPhotos } = searchResult;
  const totalPhotos = results.reduce(
    (sum, result) => sum + result.photos.length,
    0
  );

  return (
    <div className="photo-results">
      <div className="results-summary">
        <h2>Search Results</h2>
        <p>
          Found {totalPhotos} {totalPhotos === 1 ? "photo" : "photos"} in{" "}
          {galleriesWithPhotos} of {totalGalleriesSearched}{" "}
          {totalGalleriesSearched === 1 ? "gallery" : "galleries"} searched
        </p>
      </div>

      {results.map((result, index) => (
        <div key={index} className="gallery-result">
          <div className="gallery-header">
            <h3>{result.galleryName}</h3>
            <p>
              {result.photos.length}{" "}
              {result.photos.length === 1 ? "photo" : "photos"} found
            </p>
            <a
              href={`${result.galleryUrl}${
                result.galleryUrl.includes("?") ? "&" : "?"
              }text=${encodeURIComponent(result.photos[0]?.bibNumber || "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-link"
            >
              View Gallery →
            </a>
          </div>

          <div className="photo-grid">
            {result.photos.map((photo, photoIndex) => (
              <div key={photoIndex} className="photo-item">
                <img
                  src={photo.thumbnail}
                  alt={`Bib #${photo.bibNumber}`}
                  loading="lazy"
                />
                <div className="photo-overlay">
                  <span>Bib #{photo.bibNumber}</span>
                  <a
                    href={photo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-full"
                  >
                    View Full Size
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
