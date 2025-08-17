// src/api/diseasesApi.js
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api'; 


const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getFilteredContent = async (diseaseIds, contentType) => {
  console.log(" [getFilteredContent] Function CALLED", { diseaseIds, contentType });

  try {
    if (!Array.isArray(diseaseIds) || diseaseIds.length === 0) {
      console.warn(" [getFilteredContent] diseaseIds is empty or not an array!");
    }

    if (!contentType) {
      console.warn(" [getFilteredContent] contentType is missing!");
    }

    console.log(" [getFilteredContent] Sending POST request to /filter");
    console.log("Payload:", { diseaseIds, contentType });

    const response = await apiClient.post('/filter', { diseaseIds, contentType });

    console.log(" [getFilteredContent] Raw API Response:", response);

    if (response.data && response.data.success) {
      console.log(" [getFilteredContent] API success flag found");

      // Remove imageUrl from results & nested disease object
      const cleanResults = (response.data.results || []).map(item => {
        const { imageUrl, ...rest } = item;
        if (item.disease) {
          const { imageUrl: _, ...cleanDisease } = item.disease;
          return { ...rest, disease: cleanDisease };
        }
        return rest;
      });

      console.log(" [getFilteredContent] Cleaned Results:", cleanResults);

      return {
        ...response.data,
        results: cleanResults,
        diseaseIds,
        contentType
      };
    } else {
      console.error(" [getFilteredContent] API returned unexpected structure", response.data);
      throw new Error('Invalid filtered content response structure');
    }

  } catch (error) {
    console.error(' [getFilteredContent] ERROR:', {
      message: error.message,
      stack: error.stack,
      responseData: error.response?.data
    });

    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }

    throw error;
  } finally {
    console.log(" [getFilteredContent] Function END");
  }
};
