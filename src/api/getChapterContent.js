import axios from 'axios';
const BASE_URL = 'http://localhost:5000/api';


export const getDiseasesInChapter = async (chapterId, page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/chapters/${chapterId}/diseases`, {
      params: { page },
      timeout: 10000
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter diseases:', error.response?.status, error.message);
    throw error;
  }
};

// Debug version with enhanced logging
export const getDiseasesInChapterDebug = async (chapterId, page = 1) => {
  try {
    console.log(`Fetching diseases for chapter ${chapterId}, page ${page}`);
    
    if (!chapterId) {
      throw new Error('Chapter ID is required');
    }
    
    const response = await axios.get(`${BASE_URL}/chapters/${chapterId}/diseases`, {
      params: { page },
      timeout: 10000
    });
    
    console.log('Success:', response.status, response.data);
    return response.data;
  } catch (error) {
    console.error('API Error:', {
      status: error.response?.status,
      message: error.message,
      data: error.response?.data
    });
    throw error;
  }
};

// Simple test function
export const testChapterExists = async (chapterId) => {
  try {
    const response = await axios.get(`${BASE_URL}/chapters/${chapterId}/diseases`, {
      params: { page: 1 },
      timeout: 5000
    });
    
    return { 
      success: true, 
      status: response.status,
      data: response.data
    };
  } catch (error) {
    return { 
      success: false, 
      status: error.response?.status,
      error: error.message
    };
  }
};