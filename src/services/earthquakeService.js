/**
 * API Documentation: https://earthquake.usgs.gov/fdsnws/event/1/
 */

const USGS_BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query';


export const fetchEarthquakes = async (params = {}) => {
  try {
    const defaultParams = {
      format: 'geojson',
      orderby: 'time',
      limit: 1000,
      minmagnitude: 2.5, // filter out very small earthquakes (2.5 is the threshold where humans can feel the earthquake)
      ...params
    };

    const searchParams = new URLSearchParams();
    
    Object.entries(defaultParams).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        searchParams.append(key, value);
      }
    });

    const url = `${USGS_BASE_URL}?${searchParams.toString()}`;
    console.log('URL:', url);
    console.log('Fetching earthquakes from:', url);

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    console.log(`Fetched ${data.features.length} earthquakes`);
    return data;
    
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    throw error;
  }
};


export const getRecentEarthquakes = async (days = 7) => {
  const endtime = new Date().toISOString();
  const starttime = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
  
  return fetchEarthquakes({
    starttime,
    endtime,
  });
};

// convert the earthquake data to a more manageable format
export const formatEarthquakeData = (earthquake) => {
  const { properties, geometry } = earthquake;
  
  return {
    id: earthquake.id,
    magnitude: properties.mag,
    place: properties.place,
    time: new Date(properties.time).toLocaleString(),
    coordinates: [geometry.coordinates[1], geometry.coordinates[0]], // [lat, lng]
    depth: geometry.coordinates[2],
    url: properties.url,
    title: properties.title,
    significance: properties.sig,
    felt: properties.felt,
    tsunami: properties.tsunami
  };
};
