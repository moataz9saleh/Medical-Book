import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getDiseasesInChapterDebug, testChapterExists } from '../api/getChapterContent.js';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import './ChapterContent.css';

const ChapterContent = () => {
  const { id: chapterId } = useParams();
  
  // State management
  const [diseases, setDiseases] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Normalize API response to consistent format
  const normalizeApiResponse = useCallback((result, page) => {
    let normalizedDiseases = [];
    let normalizedPagination = null;

    // Handle single disease response
    if (result.disease) {
      normalizedDiseases = [result.disease];
      normalizedPagination = {
        currentPage: result.page || page,
        totalPages: result.totalPages || 1,
        totalItems: 1,
        hasNext: (result.page || page) < (result.totalPages || 1),
        hasPrev: (result.page || page) > 1
      };
    }
    // Handle multiple diseases response
    else if (result.success && result.diseases) {
      normalizedDiseases = result.diseases;
      normalizedPagination = result.pagination;
    }
    // Handle direct array response
    else if (Array.isArray(result)) {
      normalizedDiseases = result;
      normalizedPagination = {
        currentPage: page,
        totalPages: 1,
        totalItems: result.length,
        hasNext: false,
        hasPrev: false
      };
    }
    // Handle nested data response
    else if (result.data && Array.isArray(result.data)) {
      normalizedDiseases = result.data;
      normalizedPagination = result.pagination || {
        currentPage: page,
        totalPages: 1,
        totalItems: result.data.length,
        hasNext: false,
        hasPrev: false
      };
    }
    // Handle direct disease object
    else if (result._id || result.id) {
      normalizedDiseases = [result];
      normalizedPagination = {
        currentPage: 1,
        totalPages: 1,
        totalItems: 1,
        hasNext: false,
        hasPrev: false
      };
    }

    return { diseases: normalizedDiseases, pagination: normalizedPagination };
  }, []);

  // Fetch diseases from chapter
  const fetchDiseases = useCallback(async (page = 1) => {
    if (!chapterId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await getDiseasesInChapterDebug(chapterId, page);
      console.log('API Response:', result);
      console.log('Chapter ID:', chapterId);
      console.log('Page:', page);
      
      // Handle API error response
      if (result.success === false) {
        throw new Error(result.error || 'Unknown error from API');
      }
      
      const normalized = normalizeApiResponse(result, page);
      setDiseases(normalized.diseases);
      setPagination(normalized.pagination);
      setCurrentPage(page);
      
    } catch (error) {
      console.error('Failed to fetch diseases:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        url: error.config?.url
      });
      
      // Determine appropriate error message
      let errorMessage = 'Failed to fetch diseases';
      if (error.response?.status === 500) {
        errorMessage = 'Server error (500) - Check server logs';
      } else if (error.response?.status === 404) {
        errorMessage = 'Chapter not found (404)';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      setDiseases([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, [chapterId, normalizeApiResponse]);

  // Initial fetch when component mounts or chapterId changes
  useEffect(() => {
    console.log('useEffect triggered - chapterId:', chapterId);
    fetchDiseases(1);
  }, [chapterId, fetchDiseases]);

  // Handle pagination
  const handlePageChange = useCallback((newPage) => {
    fetchDiseases(newPage);
  }, [fetchDiseases]);

  // Test chapter existence
  const handleTestChapter = useCallback(async () => {
    try {
      const test = await testChapterExists(chapterId);
      console.log('Chapter test result:', test);
      alert(`Chapter test: ${test.success ? 'SUCCESS' : 'FAILED'}\nCheck console for details`);
    } catch (error) {
      console.error('Chapter test failed:', error);
      alert('Chapter test failed - Check console for details');
    }
  }, [chapterId]);

  // Loading state
  if (loading) {
    return (
      <>
        <Header />
        <div className="chapter-container">
          <div>Loading diseases...</div>
        </div>
        <Footer />
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Header />
        <div className="chapter-container">
          <div className="error-container">
            <p className="error">Error: {error}</p>
            <div className="debug-info">
              <p>Chapter ID: {chapterId}</p>
              <p>Current Page: {currentPage}</p>
            </div>
            <div className="error-actions">
              <button onClick={() => fetchDiseases(currentPage)} className="retry-button">
                Try Again
              </button>
              <button onClick={handleTestChapter} className="test-button">
                Test Chapter ID
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Main render
  return (
    <>
      <Header />
      <div className="chapter-container">
        <div className="chapter-header">
          <h1 className="chapter-title">
            {diseases.length > 0 && diseases[0].name ? diseases[0].name : 'Disease Reference'}
          </h1>
        </div>

        <div className="content-wrapper">
          {diseases.length === 0 ? (
            <div className="empty-state">
              <p>No diseases found in this chapter.</p>
            </div>
          ) : (
            <div className="diseases-list">
              {diseases.map((disease, index) => (
                <div key={disease._id || index} className="disease-card">
                  <h3 className="disease-name">{disease.name}</h3>
                  
                  {disease.attributes && Object.keys(disease.attributes).length > 0 ? (
                    <table className="content-table">
                      <tbody>
                        {Object.entries(disease.attributes).map(([key, value]) => (
                          <tr key={key}>
                            <td className="section-content">
                              <div className="content-text">{String(value)}</div>
                            </td>
                            <td className="section-label">{key}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="no-attributes">
                      <p>No additional information available for this disease.</p>
                    </div>
                  )}

                  {disease.images && disease.images.length > 0 && (
                    <div className="disease-images">
                      <h4>Images:</h4>
                      <div className="images-grid">
                        {disease.images.map((image, imgIndex) => (
                          <div key={imgIndex} className="image-container">
                            {image.base64 ? (
                              <img 
                                src={`data:${image.contentType};base64,${image.base64}`}
                                alt={image.filename || `Disease image ${imgIndex + 1}`}
                                loading="lazy"
                              />
                            ) : (
                              <div className="image-placeholder">
                                Image {imgIndex + 1}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>
            <span>Page {currentPage} of {pagination.totalPages}</span>
            <button
              disabled={currentPage === pagination.totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}

        <div className="page-counter">
          {pagination ? (
            <span>Disease {pagination.currentPage} of {pagination.totalPages}</span>
          ) : (
            <span>{diseases.length} disease(s) found</span>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ChapterContent;