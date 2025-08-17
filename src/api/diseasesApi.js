import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Basic logging interceptors
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(`API Error: ${error.response?.status || 'Network Error'} - ${error.config?.url}`);
    return Promise.reject(error);
  }
);

// Helper function to extract array from various response formats
const extractArray = (data) => {
  if (Array.isArray(data)) return data;
  if (data.results && Array.isArray(data.results)) return data.results;
  if (data.data && Array.isArray(data.data)) return data.data;
  if (data.diseases && Array.isArray(data.diseases)) return data.diseases;
  if (data.success && data.data) {
    return Array.isArray(data.data) ? data.data : [data.data];
  }
  return [data];
};

export const getDiseasesByChapter = async () => {
  try {
    const response = await apiClient.get('/filter/diseases');
    return response.data;
  } catch (error) {
    console.error('Error fetching diseases by chapter:', error);
    throw error;
  }
};

export const searchDiseases = async (query) => {
  try {
    // Try primary search endpoint
    try {
      const response = await apiClient.get('/filter/search', {
        params: { query }
      });
      return extractArray(response.data);
    } catch (primaryError) {
      console.log('Primary search failed, trying fallback');
    }

    // Fallback: get all diseases and filter locally
    const allDiseases = await getDiseasesByChapter();
    const diseases = extractArray(allDiseases);
    
    const filtered = diseases.filter(disease => {
      const nameMatch = disease.name?.toLowerCase().includes(query.toLowerCase());
      const attributeMatch = disease.attributes && 
        Object.values(disease.attributes).some(attr => 
          typeof attr === 'string' && attr.toLowerCase().includes(query.toLowerCase())
        );
      return nameMatch || attributeMatch;
    });
    
    return filtered;
  } catch (error) {
    console.error('Search failed:', error);
    throw error;
  }
};

export const getDiseaseById = async (diseaseId) => {
  try {
    // Try most likely endpoint first
    const response = await apiClient.get(`/chapters/${diseaseId}/content`);
    return response.data;
  } catch (error) {
    console.error('Error fetching disease by ID:', error);
    throw error;
  }
};