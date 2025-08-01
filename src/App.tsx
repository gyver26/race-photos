import { useState } from "react";
import "./App.css";
import SearchForm from "./components/SearchForm";
import PhotoResults from "./components/PhotoResults";
import { searchPhotos } from "./services/photohawk";

export interface SearchParams {
  eventDate: string;
  eventName: string;
  bibNumber: string;
}

export interface PhotoResult {
  galleryName: string;
  galleryUrl: string;
  photos: Array<{
    url: string;
    thumbnail: string;
    bibNumber: string;
  }>;
}

export interface SearchResultSummary {
  results: PhotoResult[];
  totalGalleriesSearched: number;
  galleriesWithPhotos: number;
}

function App() {
  const [searchResults, setSearchResults] =
    useState<SearchResultSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    setSearchResults(null);

    try {
      const results = await searchPhotos(params);
      setSearchResults(results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred while searching"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="app-sidebar">
        <header className="app-header">
          <h1>PhotoHawk Race Finder</h1>
          <p>
            Find all your race photos across PhotoHawk galleries in one place
          </p>
        </header>

        <SearchForm onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="error-message">
            <p>Error: {error}</p>
          </div>
        )}

        {loading && (
          <div className="loading">
            <p>Searching for your photos...</p>
          </div>
        )}
      </div>

      <main className="app-main">
        <PhotoResults searchResult={searchResults} />
      </main>
    </div>
  );
}

export default App;
