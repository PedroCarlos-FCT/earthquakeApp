import React, { useState, useEffect } from "react";
import { parseSearchQuery } from "../utils/searchParser";
import { Card, Button, XIcon } from "./ui";

const EarthquakeSearch = ({ onSearch, loading = false, className = "" }) => {
  const [query, setQuery] = useState("");
  const [parsedParams, setParsedParams] = useState({});

  // Parse query in real-time to show preview
  useEffect(() => {
    if (query.trim()) {
      const params = parseSearchQuery(query);
      setParsedParams(params);
    } else {
      setParsedParams({});
    }
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      const params = parseSearchQuery(query);
      onSearch(params, query);
    }
  };

  const handleClear = () => {
    setQuery("");
    setParsedParams({});
    if (onSearch) {
      onSearch({}, "");
    }
  };

  const formatParamPreview = () => {
    const params = [];

    if (parsedParams.minmagnitude !== undefined) {
      if (parsedParams.maxmagnitude !== undefined) {
        params.push(
          `Magnitude: ${parsedParams.minmagnitude} - ${parsedParams.maxmagnitude}`
        );
      } else {
        params.push(`Magnitude: ≥${parsedParams.minmagnitude}`);
      }
    } else if (parsedParams.maxmagnitude !== undefined) {
      params.push(`Magnitude: ≤${parsedParams.maxmagnitude}`);
    }

    if (parsedParams.minlatitude !== undefined) {
      params.push(`Region: Custom area`);
    }

    if (parsedParams.starttime) {
      const start = new Date(parsedParams.starttime).toLocaleDateString();
      const end = new Date(parsedParams.endtime).toLocaleDateString();
      params.push(`Time: ${start} - ${end}`);
    }

    return params.join(" • ");
  };

  return (
    <div className={`earthquake-search ${className}`}>
      <Card
        title="Search Earthquakes"
        subtitle="Use natural language to search for earthquakes. Try queries like 'magnitude 6 in Japan' or 'recent earthquakes in Japan'."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., Show earthquakes above magnitude 6 in Japan"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-20"
              disabled={loading}
            />

            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2 top-2 p-1 text-gray-400 hover:text-gray-600"
                disabled={loading}
              >
                <XIcon size="sm" />
              </button>
            )}
          </div>

          {Object.keys(parsedParams).length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <p className="text-sm text-blue-800">
                <strong>Parsed search:</strong> {formatParamPreview()}
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={!query.trim() || loading}
              loading={loading}
              className="flex-1"
            >
              {loading ? "Searching..." : "Search Earthquakes"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default EarthquakeSearch;
