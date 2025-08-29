import React, { useEffect, useRef, useImperativeHandle } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import ReactDOMServer from "react-dom/server";
import { getMagColor } from "../pages/HomePage";

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const MapController = React.memo(({ selectedEarthquake }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedEarthquake) {
      const [lat, lng] = selectedEarthquake.coordinates;
      map.setView([lat, lng], 12);
    }
  }, [selectedEarthquake, map]);

  return null;
});

const popUpContent = (earthquake) => {
  const content = (
    <div className="p-3 max-w-sm">
      <h3 className="font-bold text-sm pb-2 text-gray-800">{earthquake.title}</h3>
      <div className="text-xs space-y-1.5 text-gray-600">
        <p>
          <strong className="text-gray-800">Magnitude:</strong> {earthquake.magnitude.toFixed(1)}
        </p>
        <p>
          <strong className="text-gray-800">Location:</strong> {earthquake.place}
        </p>
        <p>
          <strong className="text-gray-800">Time:</strong> {earthquake.time}
        </p>
        <p>
          <strong className="text-gray-800">Depth:</strong> {earthquake.depth.toFixed(1)} km
        </p>
      </div>
    </div>
  );

  // Convert the React element to an HTML string
  return ReactDOMServer.renderToString(content);
};

const MarkerCluster = React.memo(
  ({ earthquakes, selectedEarthquake, onEarthquakeClick }) => {
    const map = useMap();
    const markersRef = useRef(null);
    const markersMapRef = useRef(new Map());

    useEffect(() => {
      if (!map) return;

      // Create marker cluster group with optimized settings
      const markers = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 50, // Maximum radius of a cluster in pixels
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        zoomToBoundsOnClick: true,
        removeOutsideVisibleBounds: true, // Remove markers outside viewport
        animate: true,
        animateAddingMarkers: true,
        disableClusteringAtZoom: 12, // Disable clustering at high zoom levels
        iconCreateFunction: function (cluster) {
          const childCount = cluster.getChildCount();
          let c = " marker-cluster-";
          if (childCount < 10) {
            c += "small";
          } else if (childCount < 100) {
            c += "medium";
          } else {
            c += "large";
          }

          const childMarkers = cluster.getAllChildMarkers();
          const maxMag = Math.max(
            ...childMarkers.map(
              (marker) => marker.earthquakeData?.magnitude || 0
            )
          );

          let colorClass = "marker-cluster-small";
          if (maxMag >= 7) colorClass = "marker-cluster-large-red";
          else if (maxMag >= 6) colorClass = "marker-cluster-medium-orange";
          else if (maxMag >= 5) colorClass = "marker-cluster-medium-yellow";

          return new L.DivIcon({
            html: "<div><span>" + childCount + "</span></div>",
            className: "marker-cluster" + c + " " + colorClass,
            iconSize: new L.Point(40, 40),
          });
        },
      });

      markersRef.current = markers;
      map.addLayer(markers);

      return () => {
        if (map && markersRef.current) {
          map.removeLayer(markersRef.current);
        }
      };
    }, [map]);

    useEffect(() => {
      if (!markersRef.current) return;

      const markers = markersRef.current;
      const markersMap = markersMapRef.current;

      markers.clearLayers();
      markersMap.clear();

      earthquakes.forEach((earthquake) => {
        const [lat, lng] = earthquake.coordinates;
        const { magnitude} = earthquake;

        const marker = L.marker([lat, lng], {
          icon: createCustomIcon(magnitude),
        });

        marker.earthquakeData = earthquake;

        marker.bindPopup(popUpContent(earthquake));

        marker.on("click", () => {
          map.closePopup();
          marker.openPopup();
          onEarthquakeClick(earthquake);
        });

        marker.on("popupclose", () => {
          if (selectedEarthquake && selectedEarthquake.id === earthquake.id) {
            onEarthquakeClick(null);
          }
        });

        markers.addLayer(marker);
        markersMap.set(earthquake.id, marker);
      });

      markers.refreshClusters();
    }, [earthquakes, selectedEarthquake, onEarthquakeClick]);

    useEffect(() => {
      const markersMap = markersMapRef.current;

      markersMap.forEach((marker, id) => {
        const earthquake = earthquakes.find((eq) => eq.id === id);
        if (earthquake) {
          marker.setIcon(createCustomIcon(earthquake.magnitude));
        }
        marker.closePopup();
      });

      if (selectedEarthquake && markersMap.has(selectedEarthquake.id)) {
        const selectedMarker = markersMap.get(selectedEarthquake.id);
        if (selectedMarker) {
          const selectedIcon = createCustomIcon(
            selectedEarthquake.magnitude,
            true
          );
          selectedMarker.setIcon(selectedIcon);
          
          selectedMarker.openPopup();
        }
      }
    }, [selectedEarthquake, earthquakes]);

    return null;
  }
);



const createCustomIcon = (magnitude, isSelected = false) => {
  const color = getMagColor(magnitude);
  const size = isSelected ? 30 : 15;

  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        border: 2px solid white;
        border-radius: 50%;
        width: ${size}px;
        height: ${size}px;
      "></div>
    `,
    className: "custom-earthquake-marker",
    iconSize: [size, size],
  });
};

const EarthquakeMap = React.forwardRef(
  (
    {
      earthquakes,
      selectedEarthquakeId,
      onEarthquakeClick,
      height = "500px",
    }
  ) => {
    const mapRef = useRef(null);

    const selectedEarthquake = earthquakes.find(
      (eq) => eq.id === selectedEarthquakeId
    );

    return (
      <div className="flex flex-col justify-around gap-4 lg:gap-0">
        <div>
          <MapContainer
            center={[20, 0]}
            zoom={2}
            style={{ height, width: "100%" }}
            ref={mapRef}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapController selectedEarthquake={selectedEarthquake} />

            <MarkerCluster
              earthquakes={earthquakes}
              selectedEarthquake={selectedEarthquake}
              onEarthquakeClick={onEarthquakeClick}
            />
          </MapContainer>
        </div>

        <div className="pt-4 bg-white p-4 rounded-lg border border-gray-300 shadow-sm">
          <h5 className="font-medium text-xs pb-2 text-gray-700">
            Earthquake Magnitudes
          </h5>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-600"></div>
              <span>≥ 7.0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-600"></div>
              <span>6.0 - 6.9</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-600"></div>
              <span>5.0 - 5.9</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-600"></div>
              <span>4.0 - 4.9</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-500"></div>
              <span>&lt; 4.0</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

EarthquakeMap.displayName = "EarthquakeMap";

export default EarthquakeMap;
