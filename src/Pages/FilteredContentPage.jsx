import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import './filteredContent.css';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const FilteredContent = () => {
  const location = useLocation();
  const [contentData, setContentData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (location.state && location.state.contentData) {
      const { contentData: data } = location.state;
      
      
      const results = data.results || data;
      setContentData(Array.isArray(results) ? results : []);
      setFilteredData(Array.isArray(results) ? results : []);
    } else {
      
      setContentData([]);
      setFilteredData([]);
    }
  }, [location.state]);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = contentData.filter(item => 
        item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.disease.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(contentData);
    }
  }, [searchTerm, contentData]);

  

  const formatContent = (content) => {
    if (!content) return '';
    
    
    const cleanedContent = content
      .replace(/·/g, '. ') 
      .replace(/\.\s*\./g, '.') 
      .replace(/^\s*\.+\s*/, '') 
      .replace(/\s*\.+\s*$/, '') 
      .trim();
    
    return cleanedContent;
  };

  const getFilterTypeLabel = () => {
    return location.state?.filterTypeLabel || location.state?.filterType || 'Content';
  };

  const getSelectedFiltersInfo = () => {
    const selectedFilters = location.state?.selectedFilters || [];
    const filterType = location.state?.filterType || '';
    
    return {
      count: selectedFilters.length,
      type: filterType,
      filters: selectedFilters
    };
  };

  const selectedFiltersInfo = getSelectedFiltersInfo();

  return (
    <>
    <Header/>
    <div className="filtered-content-container">
      {/* Header Section */}
      <div className="content-header">
        <div className="header-info">
          <h1 className="page-title">
            {getFilterTypeLabel()} Content
          </h1>
          <div className="results-info">
            <span className="results-count">
              {filteredData.length} result{filteredData.length !== 1 ? 's' : ''} found
            </span>
            {selectedFiltersInfo.count > 0 && (
              <span className="filters-applied">
                <Filter className="filter-icon" />
                {selectedFiltersInfo.count} filter{selectedFiltersInfo.count !== 1 ? 's' : ''} applied
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="content-search-bar">
        <div className="search-input-container">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search within results..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="content-search-input"
          />
        </div>
      </div>

      {/* Content Table */}
      <div className="content-table-container">
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading content...</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Search size={48} />
            </div>
            <h3>No content found</h3>
            <p>
              {contentData.length === 0 
                ? "No data was provided from the search."
                : "Your search didn't match any content. Try different keywords."
              }
            </p>
          </div>
        ) : (
          <table className="content-table">
            <thead>
              <tr>
                <th className="table-header disease-header">Disease</th>
                <th className="table-header chapter-header">Chapter</th>
                <th className="table-header type-header">Content Type</th>
                <th className="table-header content-header">Content</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={`${item.disease._id}-${index}`} className="table-row">
                  <td className="table-cell disease-cell">
                    <div className="disease-info">
                      <span className="disease-number">#{item.disease.number}</span>
                      <span className="disease-name">{item.disease.name}</span>
                    </div>
                  </td>
                  <td className="table-cell chapter-cell">
                    <div className="chapter-info">
                      <span className="chapter-roman">{item.disease.chapter.roman}</span>
                      <span className="chapter-title">{item.disease.chapter.title}</span>
                    </div>
                  </td>
                  <td className="table-cell type-cell">
                    <span className="content-type-badge">
                      {item.contentType}
                    </span>
                  </td>
                  <td className="table-cell content-cell">
                    <div className="content-text">
                      {formatContent(item.content)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer Summary */}
      {filteredData.length > 0 && (
        <div className="content-footer">
          <div className="summary-stats">
            <span>Showing {filteredData.length} of {contentData.length} results</span>
            {searchTerm && (
              <span className="search-indicator">
                Filtered by: "{searchTerm}"
              </span>
            )}
          </div>
        </div>
      )}
    </div>
    <Footer/>
    </>
  );
};

export default FilteredContent;