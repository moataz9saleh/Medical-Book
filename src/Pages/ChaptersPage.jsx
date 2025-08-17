import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import './ChaptersPage.css';
import { bookAPI } from '../api/Books.Api.js';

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
    <div className={`container${filterOpen ? ' modal-open' : ''}`}>
      <Header onSearchClick={() => setFilterOpen(true)} />

      <main className="main-content">
        <h2>Bird Disease Reference Library</h2>
        <p>
          Comprehensive guides to help you identify, understand, and treat common and rare bird diseases with ease.
        </p>

        {loading && (
          <div className="loading-container">
            <p>Loading chapters...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error">Error: {error}</p>
            <button onClick={refetch} className="retry-button">
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && filteredChapters.length === 0 && (
          <div className="empty-state">
            {selectedChapters.length > 0 ? (
              <>
                <p>No chapters match your current selection.</p>
                <button onClick={() => setSelectedChapters([])}>Clear Selection</button>
              </>
            ) : (
              <p>No chapters available.</p>
            )}
          </div>
        )}

        <div className="card-grid">
          {filteredChapters.map((chapter, idx) => (
            <div key={chapter._id || idx} className="card">
              <div className="book-info">
                <svg></svg>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
              </div>
              <div className="book-actions">
                <div className="page-count">{chapter.totalPages} pages</div>
                <button
                  onClick={() => navigate(`/chapter/${chapter._id}`)}
                  className="navigate-button"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {pagination && pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={pagination.currentPage === 1}
              onClick={() => refetch({ page: pagination.currentPage - 1 })}
            >
              Previous
            </button>
            <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
            <button
              disabled={pagination.currentPage === pagination.totalPages}
              onClick={() => refetch({ page: pagination.currentPage + 1 })}
            >
              Next
            </button>
          </div>
        )}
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
  );
}
