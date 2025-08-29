import React, { useState, useMemo } from "react";
import { getMagColor } from "../pages/HomePage";
import { LoadingSpinner, EmptyState, Card, Button } from "./ui";
import { SortIcon, ChevronDownIcon, ChevronUpIcon, ChevronRightIcon, DocumentIcon } from "./ui/Icons";

const formatPlace = (place) => {
  if (!place) return "Unknown location";
  return place;
};


const EarthquakeListItem = ({ earthquake, isSelected, onClick }) => {
  const { magnitude, place, time, depth, felt } = earthquake;

  return (
    <div
      className={`p-4 border-b border-gray-200 cursor-pointer transition-colors hover:bg-gray-50 ${
        isSelected ? "bg-blue-50 border-blue-300" : ""
      }`}
      onClick={() => onClick(earthquake)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 pb-2">
            <span
              style={{ backgroundColor: getMagColor(magnitude) }}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white"
            >
              M{magnitude}
            </span>
            <h3 className="text-sm font-medium text-gray-900 truncate">
              {formatPlace(place)}
            </h3>
          </div>

          <div className="space-y-1 text-xs text-gray-600">
            <p>{time}</p>
            <div className="flex gap-4">
              {depth > 0&& <span>Depth: {depth.toFixed(2)} km</span>}
              {felt && <span>Felt: {felt} reports</span>}
            </div>
          </div>
        </div>

        <div className="ml-2 flex-shrink-0">
          <ChevronRightIcon className="text-gray-400" size="sm" />
        </div>
      </div>
    </div>
  );
};


const EarthquakeList = ({
  earthquakes = [],
  onEarthquakeClick,
  selectedEarthquakeId,
  loading = false,
  className = "",
  maxHeight = "500px",
}) => {
  const [sortBy, setSortBy] = useState("time"); // 'time', 'magnitude', 'depth'
  const [sortOrder, setSortOrder] = useState("desc"); // 'asc', 'desc'

  const sortedEarthquakes = useMemo(() => {
    if (!earthquakes || earthquakes.length === 0) return [];

    return [...earthquakes].sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case "magnitude":
          aValue = a.magnitude;
          bValue = b.magnitude;
          break;
        case "depth":
          aValue = a.depth;
          bValue = b.depth;
          break;
        case "time":
        default:
          aValue = new Date(a.time).getTime();
          bValue = new Date(b.time).getTime();
          break;
      }

      const comparison = aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      return sortOrder === "desc" ? -comparison : comparison;
    });
  }, [earthquakes, sortBy, sortOrder]);

  const handleSort = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(newSortBy);
      setSortOrder("desc");
    }
  };

  const getSortIcon = (field) => {
    if (sortBy !== field) {
      return <SortIcon className="text-gray-400" size="sm" />;
    }

    return sortOrder === "desc" ? (
      <ChevronDownIcon className="text-gray-600" size="sm" />
    ) : (
      <ChevronUpIcon className="text-gray-600" size="sm" />
    );
  };

  if (loading) {
    return (
      <div className={`earthquake-list ${className}`}>
        <Card title="Loading Earthquakes...">
          <LoadingSpinner size="lg" text="Fetching earthquake data..." />
        </Card>
      </div>
    );
  }

  if (!earthquakes || earthquakes.length === 0) {
    return (
      <div className={`earthquake-list ${className}`}>
        <Card title="Earthquakes">
          <EmptyState
            icon={<DocumentIcon size="xl" className="text-gray-300" />}
            title="No earthquakes found"
            description="Try adjusting your search criteria"
          />
        </Card>
      </div>
    );
  }

  return (
    <div className={`earthquake-list ${className}`}>
      <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-900">
              Earthquakes ({earthquakes.length})
            </h2>
            <p className="text-sm text-gray-600">
              Click an earthquake to zoom on map
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant={sortBy === "time" ? "primary" : "outline"}
              size="sm"
              onClick={() => handleSort("time")}
              className="flex items-center gap-1"
            >
              Time {getSortIcon("time")}
            </Button>
            <Button
              variant={sortBy === "magnitude" ? "primary" : "outline"}
              size="sm"
              onClick={() => handleSort("magnitude")}
              className="flex items-center gap-1"
            >
              Magnitude {getSortIcon("magnitude")}
            </Button>
            <Button
              variant={sortBy === "depth" ? "primary" : "outline"}
              size="sm"
              onClick={() => handleSort("depth")}
              className="flex items-center gap-1"
            >
              Depth {getSortIcon("depth")}
            </Button>
          </div>
        </div>

        <div className="overflow-y-auto" style={{ maxHeight }}>
          {sortedEarthquakes.map((earthquake) => (
            <EarthquakeListItem
              key={earthquake.id}
              earthquake={earthquake}
              isSelected={earthquake.id === selectedEarthquakeId}
              onClick={onEarthquakeClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EarthquakeList;
