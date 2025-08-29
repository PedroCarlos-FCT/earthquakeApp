import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import EarthquakeMap from "../components/EarthquakeMap";
import EarthquakeList from "../components/EarthquakeList";
import EarthquakeSearch from "../components/EarthquakeSearch";
import {
  getRecentEarthquakes,
  fetchEarthquakes,
  formatEarthquakeData,
} from "../services/earthquakeService";
import { PageLayout, ErrorMessage } from "../components/ui";

export const getMagColor = (magnitude) => {
  if (magnitude >= 7) return "#dc2626"; // red
  if (magnitude >= 6) return "#ea580c"; // orange
  if (magnitude >= 5) return "#ca8a04"; // yellow
  if (magnitude >= 4) return "#16a34a"; // green
  return "#6b7280"; // gray
};

const HomePage = () => {
  const { userRole, isAdmin, isViewer, USER_ROLES } = useAuth();

  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEarthquakeId, setSelectedEarthquakeId] = useState(null);
  const [currentQuery, setCurrentQuery] = useState("");

  const mapRef = useRef(null);


  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getRecentEarthquakes(7); 
      const formattedEarthquakes = data.features.map(formatEarthquakeData);

      setEarthquakes(formattedEarthquakes);
      setCurrentQuery("Recent earthquakes (last 7 days)");
    } catch (err) {
      console.error("Error loading initial earthquake data:", err);
      setError("Failed to load earthquake data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchParams, query) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedEarthquakeId(null);

      let data;

      if (Object.keys(searchParams).length === 0) {
        data = await getRecentEarthquakes(7);
        setCurrentQuery("Recent earthquakes (last 7 days)");
      } else {
        data = await fetchEarthquakes({
          ...searchParams
        });
        setCurrentQuery(query || "Custom search");
      }

      const formattedEarthquakes = data.features.map(formatEarthquakeData);
      setEarthquakes(formattedEarthquakes);

    } catch (err) {
      console.error("Error searching earthquakes:", err);
      setError("Failed to search earthquakes. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const handleEarthquakeClick = (earthquake) => {
    if (!earthquake) {
      setSelectedEarthquakeId(null);
      return;
    }

    if (selectedEarthquakeId && selectedEarthquakeId !== earthquake.id) {
      setSelectedEarthquakeId(null);

      /* Wait a brief moment before opening the new popup, this is needed to
        avoid the new popup from suffering from the old popup's closing animation.
      */
      setTimeout(() => {
        setSelectedEarthquakeId(earthquake.id);

        if (mapRef.current) {
          mapRef.current.zoomToEarthquake(earthquake);
        }
      }, 100);
    } else {
      setSelectedEarthquakeId(earthquake.id);

      if (mapRef.current) {
        mapRef.current.zoomToEarthquake(earthquake);
      }
    }
  };

  const handleMapEarthquakeClick = (earthquake) => {
    setSelectedEarthquakeId(earthquake ? earthquake.id : null);
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (!userRole) {
      return;
    }
    if (userRole !== USER_ROLES.VIEWER && userRole !== USER_ROLES.ADMIN) {
      console.error(
        `User role must be either ${USER_ROLES.VIEWER} or ${USER_ROLES.ADMIN}, got: ${userRole}`
      );
    }
    if (isViewer() === isAdmin()) {
      console.error("User cannot be both viewer and admin simultaneously");
    }
  }, [userRole]);

  return (
    <PageLayout>
          {/* Search component */}
          <EarthquakeSearch onSearch={handleSearch} loading={loading} />

          {error && (
            <ErrorMessage 
              message="Please try retrying the search"
              onRetry={loadInitialData}
            />
          )}
          {currentQuery && (
            <div className="py-6 text-lg text-blue-600">
              Currently viewing:{" "}
              <span className="font-medium">{currentQuery}</span>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">

              <EarthquakeMap
                ref={mapRef}
                earthquakes={earthquakes}
                onEarthquakeClick={handleMapEarthquakeClick}
                selectedEarthquakeId={selectedEarthquakeId}
                height="600px"
              />

              <EarthquakeList
                earthquakes={earthquakes}
                onEarthquakeClick={handleEarthquakeClick}
                selectedEarthquakeId={selectedEarthquakeId}
                loading={loading}
                maxHeight="600px"
              />
          </div>

          {earthquakes.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-300 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Statistics
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {earthquakes.length}
                  </div>
                  <div className="text-sm text-gray-600">Total Earthquakes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.max(...earthquakes.map((eq) => eq.magnitude)).toFixed(
                      1
                    )}
                  </div>
                  <div className="text-sm text-gray-600">Highest Magnitude</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {(
                      earthquakes.reduce((sum, eq) => sum + eq.magnitude, 0) /
                      earthquakes.length
                    ).toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-600">Average Magnitude</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {earthquakes.filter((eq) => eq.magnitude >= 5).length}
                  </div>
                  <div className="text-sm text-gray-600">Magnitude 5+</div>
                </div>
              </div>
            </div>
          )}
    </PageLayout>
  );
};

export default HomePage;
