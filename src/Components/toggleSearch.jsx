import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { getDiseasesByChapter, searchDiseases } from '../api/diseasesApi';
import { getFilteredContent } from '../api/getFilteredContent.Api';
import { useNavigate } from 'react-router-dom';

const ToggleSearchComponent = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [filterOptions, setFilterOptions] = useState([]);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilterType, setSelectedFilterType] = useState('clinical_signs');
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  const filterTypes = [
    { value: 'clinical_signs', label: 'Clinical signs' },
    { value: 'pm_lesions', label: 'P.M. Lesions' }
  ];

  useEffect(() => {
    const fetchFilterData = async () => {
      setIsLoading(true);
      try {
        const data = await getDiseasesByChapter();
        const diseases = Array.isArray(data) ? data : data.diseases;
        const formatted = [];

        if (Array.isArray(diseases)) {
          diseases.forEach((disease) => {
            if (disease.attributes && typeof disease.attributes === 'object') {
              Object.entries(disease.attributes).forEach(([label, content]) => {
                if (content && content.trim()) {
                  let type, category;
                  const normalizedLabel = label.toLowerCase().replace(/\./g, '').replace(/\s+/g, '').trim();

                  if (normalizedLabel.includes('clinicalsign')) {
                    type = 'clinical_signs';
                    category = 'Clinical signs'; 
                  } else if (
                    normalizedLabel.includes('pmlesion') ||
                    normalizedLabel.includes('postmortemlesion')
                  ) {
                    type = 'pm_lesions';
                    category = 'P.M. Lesions';
                  } else {
                    type = 'other';
                    category = label;
                  }

                  const contentItems = content.split(/[.;]\s+/).filter(item => item.trim());
                  if (contentItems.length > 1) {
                    contentItems.forEach((item, index) => {
                      formatted.push({
                        id: `${disease._id}_${type}_${index}`,
                        name: item.trim(),
                        category,
                        type,
                        diseaseId: disease._id,
                        diseaseName: disease.name
                      });
                    });
                  } else {
                    formatted.push({
                      id: `${disease._id}_${type}_0`,
                      name: content.trim(),
                      category,
                      type,
                      diseaseId: disease._id,
                      diseaseName: disease.name
                    });
                  }
                }
              });
            } else {
              formatted.push({
                id: disease._id,
                name: disease.name,
                category: 'Disease',
                type: 'clinical_signs',
                diseaseId: disease._id,
                diseaseName: disease.name
              });
            }
          });
        }

        setFilterOptions(formatted);
        setFilteredOptions(formatted);
      } catch (error) {
        console.error('Failed to fetch diseases:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen) fetchFilterData();
  }, [isOpen]);

  useEffect(() => {
    let filtered = filterOptions;
    if (searchTerm) {
      filtered = filtered.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredOptions(filtered);
  }, [searchTerm, filterOptions]);

  const handleToggleFilter = (filterId) => {
    setSelectedFilters(prev =>
      prev.includes(filterId) ? prev.filter(id => id !== filterId) : [...prev, filterId]
    );
  };

  const handleRemoveFilter = (filterId) => {
    setSelectedFilters(prev => prev.filter(id => id !== filterId));
  };

  const handleFilterTypeChange = (e) => {
    setSelectedFilterType(e.target.value);
  };

  const handleSearchAndNavigate = async () => {
    if (!searchTerm.trim() && selectedFilters.length === 0) {
      alert('Please enter a search term or select filters');
      return;
    }

    setIsLoading(true);
    try {
      let results = [];

      if (searchTerm.trim()) {
        const searchResponse = await searchDiseases(searchTerm.trim());
        results = Array.isArray(searchResponse) ? searchResponse : [];
      }

      if (selectedFilters.length > 0) {
        const selectedOptions = selectedFilters
          .map(filterId => filterOptions.find(opt => opt.id === filterId))
          .filter(Boolean);

        selectedOptions.forEach(option => {
          const existingDisease = results.find(r => (r._id || r.id) === option.diseaseId);
          if (!existingDisease) {
            results.push({
              _id: option.diseaseId,
              id: option.diseaseId,
              name: option.diseaseName,
              fromFilter: true
            });
          }
        });
      }

      if (results.length === 0) {
        alert('No results found for your search term.');
        return;
      }

      const uniqueDiseaseIds = [...new Set(results.map(r => r._id || r.id))];
      const contentType = filterTypes.find(ft => ft.value === selectedFilterType)?.label;
      const contentResponse = await getFilteredContent(uniqueDiseaseIds, contentType);

      navigate('/filtered-content', {
        state: {
          contentData: contentResponse,
          payload: { diseaseIds: uniqueDiseaseIds, contentType },
          searchTerm: searchTerm.trim(),
          selectedFilters: selectedFilters.map(filterId =>
            filterOptions.find(opt => opt.id === filterId)
          ).filter(Boolean),
          filterType: selectedFilterType,
          filterTypeLabel: contentType,
          searchResults: results
        }
      });

      onClose();
    } catch (error) {
      alert('Search failed. ' + (error.message || 'Unknown error occurred.'));
    } finally {
      setIsLoading(false);
    }
  };

  const clearAllFilters = () => {
    setSelectedFilters([]);
    setSearchTerm('');
    setSelectedFilterType('clinical_signs');
    setSearchResults([]);
  };

  const midPoint = Math.ceil(filteredOptions.length / 2);
  const leftColumn = filteredOptions.slice(0, midPoint);
  const rightColumn = filteredOptions.slice(midPoint);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white max-h-[90vh] overflow-y-auto rounded-xl w-[90%] max-w-4xl p-8 relative" onClick={e => e.stopPropagation()}>
        <button className="absolute top-4 right-4 text-gray-600 hover:text-gray-800" onClick={onClose}>
          <X />
        </button>

        <div className="bg-gray-100 rounded-lg p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Article name or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSearchAndNavigate()}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-md bg-white text-sm focus:ring-2 focus:ring-emerald-500"
              value={selectedFilterType}
              onChange={handleFilterTypeChange}
            >
              {filterTypes.map(filterType => (
                <option key={filterType.value} value={filterType.value}>
                  {filterType.label}
                </option>
              ))}
            </select>
            <button onClick={handleSearchAndNavigate} className="bg-emerald-600 text-white px-6 py-2 rounded-md font-medium hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </div>

          {selectedFilters.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-500">
                  {filterTypes.find(ft => ft.value === selectedFilterType)?.label || 'Selected Items'}
                </span>
                <X className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                {selectedFilters.map(filterId => {
                  const option = filterOptions.find(opt => opt.id === filterId);
                  return option ? (
                    <span key={filterId} className="flex items-center gap-1 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm">
                      {option.name}
                      <button onClick={() => handleRemoveFilter(filterId)} className="hover:text-emerald-600">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ) : null;
                })}
                <button onClick={clearAllFilters} className="text-xs text-gray-500 underline hover:text-gray-700 ml-2">Clear all</button>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-2 border-gray-300 border-b-emerald-600 rounded-full animate-spin mx-auto"></div>
              <p className="text-gray-500 mt-2">Loading filters...</p>
            </div>
          ) : filteredOptions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No filters available</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                {leftColumn.map(option => (
                  <label key={option.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="text-gray-700 text-sm">{option.name}</span>
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(option.id)}
                      onChange={() => handleToggleFilter(option.id)}
                      className="w-4 h-4 accent-emerald-600"
                    />
                  </label>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {rightColumn.map(option => (
                  <label key={option.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="text-gray-700 text-sm">{option.name}</span>
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(option.id)}
                      onChange={() => handleToggleFilter(option.id)}
                      className="w-4 h-4 accent-emerald-600"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-500 mb-3">
            {selectedFilters.length > 0
              ? `${selectedFilters.length} filter${selectedFilters.length > 1 ? 's' : ''} selected`
              : 'No filters selected'}
          </p>
          {(selectedFilters.length > 0 || searchResults.length > 0) && (
            <button
              onClick={handleSearchAndNavigate}
              disabled={isLoading}
              className="bg-emerald-600 text-white px-6 py-2 rounded-md font-medium hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500"
            >
              {isLoading ? 'Loading Content...' : `View ${filterTypes.find(ft => ft.value === selectedFilterType)?.label} Content`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToggleSearchComponent;
