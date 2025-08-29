/*
  using bounding box from https://data.humdata.org/dataset/bounding-boxes-for-countries
  to map country names with bounding box
*/

import COUNTRY_BOUNDS from './boundingBoxCountries.json';


export const parseMagnitude = (text) => {
  const lowerText = text.toLowerCase();
  
  // Patterns for magnitude detection
  const patterns = [
    // "magnitude 6", "mag 6", "magnitude above 5", "magnitude over 4.5"
    /magnitude\s+(?:above|over|greater|of\s+than|>\s*)?(\d+(?:\.\d+)?)/i,
    /mag\s+(?:above|over|greater|of\s+than|>\s*)?(\d+(?:\.\d+)?)/i,
    
    // "above magnitude 6", "over mag 5"
    /(?:above|over|greater|of\s+than|>)\s+(?:magnitude|mag)\s+(\d+(?:\.\d+)?)/i,
    
    // "magnitude between 4 and 6", "mag 4-6", "magnitude 4 to 6"
    /magnitude\s+(?:between\s+)?(\d+(?:\.\d+)?)\s*(?:and|to|-)\s*(\d+(?:\.\d+)?)/i,
    /mag\s+(?:between\s+)?(\d+(?:\.\d+)?)\s*(?:and|to|-)\s*(\d+(?:\.\d+)?)/i,
    
    // "magnitude below 4", "magnitude under 3"
    /magnitude\s+(?:below|under|less|of\s+than|<\s*)?(\d+(?:\.\d+)?)/i,
    /mag\s+(?:below|under|less|of\s+than|<\s*)?(\d+(?:\.\d+)?)/i,
    
    // Simple "M6.5", "M 6.5"
    /\bM\s*(\d+(?:\.\d+)?)/i,
    
    // Just numbers with context
    /(?:above|over|greater|of\s+than|>)\s*(\d+(?:\.\d+)?)/i,
    /(?:below|under|less|of\s+than|<)\s*(\d+(?:\.\d+)?)/i
  ];

  for (const pattern of patterns) {
    const match = lowerText.match(pattern);
    if (match) {
      const value1 = parseFloat(match[1]);
      const value2 = match[2] ? parseFloat(match[2]) : null;
      
      if (value2) {
        // 2 numbers, use user asking about between
        return {
          min: Math.min(value1, value2),
          max: Math.max(value1, value2)
        };
      } else if (lowerText.includes('above') || lowerText.includes('over') || 
                 lowerText.includes('greater') || lowerText.includes('>')) {
        // Above: "above magnitude 6"
        return { min: value1, max: null };
      } else if (lowerText.includes('below') || lowerText.includes('under') || 
                 lowerText.includes('less') || lowerText.includes('<')) {
        // Below: "below magnitude 4"
        return { min: null, max: value1 };
      } else {
        // Exact or default to above
        return { min: value1, max: null };
      }
    }
  }
  
  return null;
};


export const parseCountry = (text) => {
  const lowerText = text.toLowerCase();
  
  for (const country of COUNTRY_BOUNDS) {
    if (lowerText.includes(country.country.toLowerCase())) {
      const bounds = {
        minlat: country.latmin,
        maxlat: country.latmax,
        minlon: country.longmin,
        maxlon: country.longmax
      };
      
      
      return { country: country.country, bounds };
    }
  }
  
  return null;
};


export const parseSearchQuery = (query) => {
  if (!query || typeof query !== 'string') {
    return {};
  }
  
  const params = {};
  
  // Parse magnitude
  const magnitude = parseMagnitude(query);
  if (magnitude) {
    if (magnitude.min !== null) params.minmagnitude = magnitude.min;
    if (magnitude.max !== null) params.maxmagnitude = magnitude.max;
  }
  
  // Parse country/region
  const country = parseCountry(query);
  if (country && country.bounds) {
    params.minlatitude = country.bounds.minlat;
    params.maxlatitude = country.bounds.maxlat;
    params.minlongitude = country.bounds.minlon;
    params.maxlongitude = country.bounds.maxlon;
  }
  
  
  return params;
};


