import axios from 'axios';

const API_BASE_URL = "http://localhost:5000/api";
axios.defaults.timeout = 10000;

const bookAPI = {
  // Get all chapters with optional filters/pagination
  getChapters: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chapters/all`, { params });
      return {
        success: true,
        chapters: Array.isArray(response.data) ? response.data : [], 
        pagination: null,
};
    } catch (error) {
      console.error('Error fetching chapters:', error);
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Failed to fetch chapters',
      };
    }
  },

};




export { bookAPI };
