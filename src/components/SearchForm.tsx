import { useState } from "react";
import type { SearchParams } from "../App";

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  loading: boolean;
}

export default function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [eventDate, setEventDate] = useState("");
  const [eventName, setEventName] = useState("");
  const [bibNumber, setBibNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!eventDate || !eventName || !bibNumber) {
      alert("Please fill in all fields");
      return;
    }

    onSearch({
      eventDate,
      eventName,
      bibNumber,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="form-group">
        <label htmlFor="eventDate">Event Date:</label>
        <input
          type="date"
          id="eventDate"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="eventName">Event Name:</label>
        <input
          type="text"
          id="eventName"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="e.g., trilogy, marathon, run"
          disabled={loading}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="bibNumber">Bib Number:</label>
        <input
          type="text"
          id="bibNumber"
          value={bibNumber}
          onChange={(e) => setBibNumber(e.target.value)}
          placeholder="e.g., 1234"
          disabled={loading}
          required
        />
      </div>

      <button type="submit" disabled={loading} className="search-button">
        {loading ? "Searching..." : "Search Photos"}
      </button>
    </form>
  );
}
