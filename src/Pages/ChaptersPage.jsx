import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import { bookAPI } from '../api/Books.Api.js';
import { Bird } from "lucide-react"; // ✅ import Bird icon

function useChapters(initialParams = {}) {
  const [chapters, setChapters] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchChapters = useCallback(async (customParams = {}) => {
    setLoading(true);
    setError(null);

    try {
      const result = await bookAPI.getChapters({ ...params, ...customParams });

      if (result.success) {
        console.log('Chapters fetched:', result.chapters);
        setChapters(result.chapters || []);
        setPagination(result.pagination || null);
      } else {
        setError(result.error || 'Unknown error');
      }
    } catch (err) {
      console.error('Fetch chapters error:', err);
      setError('Failed to fetch chapters');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchChapters();
  }, [fetchChapters]);

  return {
    chapters,
    pagination,
    loading,
    error,
    refetch: fetchChapters,
    setParams,
  };
}

function BookFilterModal({ books, selectedBooks, onClose, onToggle }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
        <h3 className="text-lg font-bold mb-4">Filter Chapters</h3>
        <div className="max-h-60 overflow-y-auto">
          {books.map((book) => (
            <label key={book._id} className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={selectedBooks.includes(book._id)}
                onChange={() => onToggle(book._id)}
                className="mr-2"
              />
              <span className="text-sm">{book.title}</span>
            </label>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default function ChaptersPage() {
  const { chapters, pagination, loading, error, refetch } = useChapters();
  const navigate = useNavigate();
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedChapters, setSelectedChapters] = useState([]);

  const toggleChapterSelection = (chapterId) => {
    setSelectedChapters(prev =>
      prev.includes(chapterId) ? prev.filter(id => id !== chapterId) : [...prev, chapterId]
    );
  };

  const filteredChapters = useMemo(() =>
    selectedChapters.length > 0
      ? chapters.filter(chapter => selectedChapters.includes(chapter._id))
      : chapters,
    [chapters, selectedChapters]
  );

  return (
    <div className={`min-h-screen bg-gray-50 font-sans${filterOpen ? ' modal-open' : ''}`}>
      <div className="flex flex-col min-h-screen">
        <Header onSearchClick={() => setFilterOpen(true)} />

        <main className="flex-1 py-12 px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Bird Disease Reference Library
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive guides to help you identify, understand, and treat common and rare bird diseases with ease.
              </p>
            </div>

            {loading && (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-[#2E8B57] mx-auto mb-4"></div>
                <p className="text-lg text-gray-600">Loading chapters...</p>
              </div>
            )}

            {error && (
              <div className="text-center py-16">
                <p className="text-red-600 text-lg mb-4">Error: {error}</p>
                <button 
                  onClick={refetch} 
                  className="bg-[#2E8B57] text-white py-3 px-6 rounded-lg hover:bg-[#3CB371] transition-colors duration-200"
                >
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && filteredChapters.length === 0 && (
              <div className="text-center py-16">
                {selectedChapters.length > 0 ? (
                  <>
                    <p className="text-lg text-gray-600 mb-4">No chapters match your current selection.</p>
                    <button 
                      onClick={() => setSelectedChapters([])}
                      className="bg-[#045b42] text-white py-2 px-4 rounded-lg hover:bg-[#3CB371\] transition-colors duration-200"
                    >
                      Clear Selection
                    </button>
                  </>
                ) : (
                  <p className="text-lg text-gray-600">No chapters available.</p>
                )}
              </div>
            )}

            {/* Chapters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {filteredChapters.map((chapter, idx) => (
                <div 
                  key={chapter._id || idx} 
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group hover:-translate-y-1"
                >
                  {/* Card Header with Bird Icon and Background - Alternating Colors */}
                  <div 
                    className={`relative h-32 flex items-center justify-center ${
                      idx % 2 === 0 
                        ? 'bg-[#045b42]' 
                        : 'bg-[#a7d7c9]'
                    }`}
                  >
                    <div className="absolute inset-0 bg-black opacity-10"></div>
                    <div className="relative z-10">
                      <Bird 
                        className={`w-10 h-10 ${
                          idx % 2 === 0 
                            ? 'text-white' 
                            : 'text-[#045b42]'
                        }`} 
                      />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#2E8B57] transition-colors duration-200 line-clamp-2">
                      {chapter.title}
                    </h3>
                    <p className="text-gray-600 mb-3 text-xs leading-relaxed line-clamp-2">
                      {chapter.description}
                    </p>
                    
                    {/* Disease Count */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-gray-500">
                        {chapter.diseaseCount} diseases
                      </span>
                      <span className="text-xs text-gray-400">
                        120 pages
                      </span>
                    </div>

                    {/* Navigate Button */}
                    <button
                      onClick={() => navigate(`/chapter/${chapter._id}`)}
                      className="w-full bg-[#045b42] text-white py-2 px-3 rounded-lg hover:bg-[#3CB371] transition-all duration-200 font-medium text-sm group-hover:shadow-md"
                    >
                      Navigate
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-16">
                <button
                  disabled={pagination.currentPage === 1}
                  onClick={() => refetch({ page: pagination.currentPage - 1 })}
                  className="bg-[#2E8B57] text-white py-3 px-6 rounded-lg hover:bg-[#3CB371] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Previous
                </button>
                <span className="text-gray-600 font-medium px-4">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  disabled={pagination.currentPage === pagination.totalPages}
                  onClick={() => refetch({ page: pagination.currentPage + 1 })}
                  className="bg-[#2E8B57] text-white py-3 px-6 rounded-lg hover:bg-[#3CB371] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </main>

        {filterOpen && (
          <BookFilterModal
            books={chapters}
            selectedBooks={selectedChapters}
            onClose={() => setFilterOpen(false)}
            onToggle={toggleChapterSelection}
          />
        )}

        <Footer />
      </div>
    </div>
  );
}