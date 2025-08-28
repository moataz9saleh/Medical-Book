import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Logging interceptors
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

// Helper to normalize different response formats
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

export const getDiseasesInChapter = async (chapterId) => {
  try {
    const response = await apiClient.get(`/chapters/${chapterId}`);
    return { success: true, diseases: response.data.diseases };
  } catch (error) {
    console.error("Error fetching diseases in chapter:", error.message);
    return { success: false, diseases: [] };
  }
};



// Get all diseases grouped by chapter (if you have such route)
export const getDiseasesByChapter = async () => {
  try {
    const response = await apiClient.get('/filter/diseases');
    return response.data;
  } catch (error) {
    console.error('Error fetching diseases by chapter:', error);
    throw error;
  }
};

export const getDiseaseById = async (diseaseId) => {
  try {
    const response = await apiClient.get(`${BASE_URL}/filter/${diseaseId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching disease:", error);
    throw error;
  }
};

// Search diseases by query
export const searchDiseases = async (query) => {
  try {
    // Try primary search endpoint
    try {
      const response = await apiClient.get('/filter/search', { params: { query } });
      return extractArray(response.data);
    }  catch (primaryError) {
        console.warn('Primary search failed:', primaryError.message);
        console.log('Trying fallback');
    }

    // Fallback: get all diseases and filter locally
    const allDiseases = await getDiseasesByChapter();
    const diseases = extractArray(allDiseases);

    return diseases.filter(disease => {
      const nameMatch = disease.name?.toLowerCase().includes(query.toLowerCase());
      const attributeMatch = disease.attributes &&
        Object.values(disease.attributes).some(attr =>
          typeof attr === 'string' && attr.toLowerCase().includes(query.toLowerCase())
        );
      return nameMatch || attributeMatch;
    });
  } catch (error) {
    console.error('Search failed:', error);
    throw error;
  }
};

// ✅ FIX: This should probably fetch a disease by ID (not chapter)
// export const getDiseaseById = async (diseaseId) => {
//   try {
//     const response = await apiClient.get(`/diseases/${diseaseId}`);
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching disease by ID:', error);
//     throw error;
//   }
// };
