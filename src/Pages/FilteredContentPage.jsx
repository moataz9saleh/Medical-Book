// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { ArrowLeft, Search, Filter } from 'lucide-react';
// import './filteredContent.css';
// import Header from '../Components/Header';
// import Footer from '../Components/Footer';

// const FilteredContent = () => {
//   const location = useLocation();
//   const [contentData, setContentData] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filteredData, setFilteredData] = useState([]);

//   useEffect(() => {
//     if (location.state && location.state.contentData) {
//       const { contentData: data } = location.state;
      
      
//       const results = data.results || data;
//       setContentData(Array.isArray(results) ? results : []);
//       setFilteredData(Array.isArray(results) ? results : []);
//     } else {
      
//       setContentData([]);
//       setFilteredData([]);
//     }
//   }, [location.state]);

//   useEffect(() => {
//     if (searchTerm.trim()) {
//       const filtered = contentData.filter(item => 
//         item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.disease.name.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//       setFilteredData(filtered);
//     } else {
//       setFilteredData(contentData);
//     }
//   }, [searchTerm, contentData]);

  

//   const formatContent = (content) => {
//     if (!content) return '';
    
    
//     const cleanedContent = content
//       .replace(/·/g, '. ') 
//       .replace(/\.\s*\./g, '.') 
//       .replace(/^\s*\.+\s*/, '') 
//       .replace(/\s*\.+\s*$/, '') 
//       .trim();
    
//     return cleanedContent;
//   };

//   const getFilterTypeLabel = () => {
//     return location.state?.filterTypeLabel || location.state?.filterType || 'Content';
//   };

//   const getSelectedFiltersInfo = () => {
//     const selectedFilters = location.state?.selectedFilters || [];
//     const filterType = location.state?.filterType || '';
    
//     return {
//       count: selectedFilters.length,
//       type: filterType,
//       filters: selectedFilters
//     };
//   };

//   const selectedFiltersInfo = getSelectedFiltersInfo();

//   return (
//     <>
//     <Header/>
//     <div className="filtered-content-container">
//       {/* Header Section */}
//       <div className="content-header">
//         <div className="header-info">
//           <h1 className="page-title">
//             {getFilterTypeLabel()} Content
//           </h1>
//           <div className="results-info">
//             <span className="results-count">
//               {filteredData.length} result{filteredData.length !== 1 ? 's' : ''} found
//             </span>
//             {selectedFiltersInfo.count > 0 && (
//               <span className="filters-applied">
//                 <Filter className="filter-icon" />
//                 {selectedFiltersInfo.count} filter{selectedFiltersInfo.count !== 1 ? 's' : ''} applied
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Search Bar */}
//       <div className="content-search-bar">
//         <div className="search-input-container">
//           <Search className="search-icon" />
//           <input
//             type="text"
//             placeholder="Search within results..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="content-search-input"
//           />
//         </div>
//       </div>

//       {/* Content Table */}
//       <div className="content-table-container">
//         {isLoading ? (
//           <div className="loading-state">
//             <div className="loading-spinner"></div>
//             <p>Loading content...</p>
//           </div>
//         ) : filteredData.length === 0 ? (
//           <div className="empty-state">
//             <div className="empty-state-icon">
//               <Search size={48} />
//             </div>
//             <h3>No content found</h3>
//             <p>
//               {contentData.length === 0 
//                 ? "No data was provided from the search."
//                 : "Your search didn't match any content. Try different keywords."
//               }
//             </p>
//           </div>
//         ) : (
//           <table className="content-table">
//             <thead>
//               <tr>
//                 <th className="table-header disease-header">Disease</th>
//                 <th className="table-header chapter-header">Chapter</th>
//                 <th className="table-header type-header">Content Type</th>
//                 <th className="table-header content-header">Content</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredData.map((item, index) => (
//                 <tr key={`${item.disease._id}-${index}`} className="table-row">
//                   <td className="table-cell disease-cell">
//                     <div className="disease-info">
//                       <span className="disease-number">#{item.disease.number}</span>
//                       <span className="disease-name">{item.disease.name}</span>
//                     </div>
//                   </td>
//                   <td className="table-cell chapter-cell">
//                     <div className="chapter-info">
//                       <span className="chapter-roman">{item.disease.chapter.roman}</span>
//                       <span className="chapter-title">{item.disease.chapter.title}</span>
//                     </div>
//                   </td>
//                   <td className="table-cell type-cell">
//                     <span className="content-type-badge">
//                       {item.contentType}
//                     </span>
//                   </td>
//                   <td className="table-cell content-cell">
//                     <div className="content-text">
//                       {formatContent(item.content)}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Footer Summary */}
//       {filteredData.length > 0 && (
//         <div className="content-footer">
//           <div className="summary-stats">
//             <span>Showing {filteredData.length} of {contentData.length} results</span>
//             {searchTerm && (
//               <span className="search-indicator">
//                 Filtered by: "{searchTerm}"
//               </span>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//     <Footer/>
//     </>
//   );
// };

// export default FilteredContent;

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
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
    return content
      .replace(/·/g, '. ')
      .replace(/\.\s*\./g, '.')
      .replace(/^\s*\.+\s*/, '')
      .replace(/\s*\.+\s*$/, '')
      .trim();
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
      <div className="p-5 max-w-[1400px] mx-auto bg-gray-100 min-h-[55vh]">
        {/* Header Section */}
        <div className="flex items-center gap-5 mb-6 p-5 bg-white rounded-xl shadow-md text-center flex-col md:flex-row md:text-left">
          <div className="flex-1 flex flex-col items-center md:items-start">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {getFilterTypeLabel()} Content
            </h1>
            <div className="flex items-center gap-4 text-sm text-green-900">
              <span className="font-semibold text-gray-700">
                {filteredData.length} result{filteredData.length !== 1 ? 's' : ''} found
              </span>
              {selectedFiltersInfo.count > 0 && (
                <span className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-md">
                  <Filter className="w-4 h-4" />
                  {selectedFiltersInfo.count} filter{selectedFiltersInfo.count !== 1 ? 's' : ''} applied
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6 p-5 bg-white rounded-xl shadow-md">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search within results..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* Content Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 px-5 text-center">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
              <p>Loading content...</p>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-5 text-center text-gray-500">
              <div className="mb-4 opacity-50">
                <Search size={48} />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No content found</h3>
              <p className="max-w-md text-base">
                {contentData.length === 0 
                  ? "No data was provided from the search."
                  : "Your search didn't match any content. Try different keywords."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="bg-gray-50 text-green-900 font-semibold p-4 text-left border-b-2 border-gray-200 sticky top-0">Disease</th>
                    <th className="bg-gray-50 text-green-900 font-semibold p-4 text-left border-b-2 border-gray-200 sticky top-0">Chapter</th>
                    <th className="bg-gray-50 text-green-900 font-semibold p-4 text-left border-b-2 border-gray-200 sticky top-0">Content Type</th>
                    <th className="bg-gray-50 text-green-900 font-semibold p-4 text-left border-b-2 border-gray-200 sticky top-0">Content</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={`${item.disease._id}-${index}`} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-4 align-top border-r border-gray-100">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs text-green-600 font-medium">#{item.disease.number}</span>
                          <span className="font-semibold text-gray-800">{item.disease.name}</span>
                        </div>
                      </td>
                      <td className="p-4 align-top border-r border-gray-100">
                        <div className="flex flex-col gap-1">
                          <span className="text-base font-bold text-green-700">{item.disease.chapter.roman}</span>
                          <span className="text-xs text-gray-500">{item.disease.chapter.title}</span>
                        </div>
                      </td>
                      <td className="p-4 align-top border-r border-gray-100">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-green-700 rounded-md text-xs font-semibold uppercase tracking-wide">
                          {item.contentType}
                        </span>
                      </td>
                      <td className="p-4 align-top max-w-[300px]">
                        <div className="text-gray-700 leading-relaxed whitespace-normal break-words pr-1">
                          {formatContent(item.content)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {filteredData.length > 0 && (
          <div className="p-4 bg-white rounded-xl shadow-md">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Showing {filteredData.length} of {contentData.length} results</span>
              {searchTerm && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">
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
