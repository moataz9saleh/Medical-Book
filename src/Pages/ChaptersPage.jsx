// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Header from "../Components/Header.jsx";
// import Footer from "../Components/Footer.jsx";
// import './ChaptersPage.css';
// import { bookAPI } from '../api/Books.Api.js';

// function useChapters(initialParams = {}) {
//   const [chapters, setChapters] = useState([]);
//   const [pagination, setPagination] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [params, setParams] = useState(initialParams);

//   const fetchChapters = useCallback(async (customParams = {}) => {
//     setLoading(true);
//     setError(null);

//     try {
//       const result = await bookAPI.getChapters({ ...params, ...customParams });

//       if (result.success) {
//         console.log('Chapters fetched:', result.chapters);
//         setChapters(result.chapters || []);
//         setPagination(result.pagination || null);
//       } else {
//         setError(result.error || 'Unknown error');
//       }
//     } catch (err) {
//       console.error('Fetch chapters error:', err);
//       setError('Failed to fetch chapters');
//     } finally {
//       setLoading(false);
//     }
//   }, [params]);

//   useEffect(() => {
//     fetchChapters();
//   }, [fetchChapters]);

//   return {
//     chapters,
//     pagination,
//     loading,
//     error,
//     refetch: fetchChapters,
//     setParams,
//   };
// }

// export default function ChaptersPage() {
//   const { chapters, pagination, loading, error, refetch } = useChapters();
//   const navigate = useNavigate();
//   const [filterOpen, setFilterOpen] = useState(false);
//   const [selectedChapters, setSelectedChapters] = useState([]);

//   const toggleChapterSelection = (chapterId) => {
//     setSelectedChapters(prev =>
//       prev.includes(chapterId) ? prev.filter(id => id !== chapterId) : [...prev, chapterId]
//     );
//   };

//   const filteredChapters = useMemo(() =>
//     selectedChapters.length > 0
//       ? chapters.filter(chapter => selectedChapters.includes(chapter._id))
//       : chapters,
//     [chapters, selectedChapters]
//   );

//   return (
//     <div className={`container${filterOpen ? ' modal-open' : ''}`}>
//       <Header onSearchClick={() => setFilterOpen(true)} />

//       <main className="main-content">
//         <h2>Bird Disease Reference Library</h2>
//         <p>
//           Comprehensive guides to help you identify, understand, and treat common and rare bird diseases with ease.
//         </p>

//         {loading && (
//           <div className="loading-container">
//             <p>Loading chapters...</p>
//           </div>
//         )}

//         {error && (
//           <div className="error-container">
//             <p className="error">Error: {error}</p>
//             <button onClick={refetch} className="retry-button">
//               Try Again
//             </button>
//           </div>
//         )}

//         {!loading && !error && filteredChapters.length === 0 && (
//           <div className="empty-state">
//             {selectedChapters.length > 0 ? (
//               <>
//                 <p>No chapters match your current selection.</p>
//                 <button onClick={() => setSelectedChapters([])}>Clear Selection</button>
//               </>
//             ) : (
//               <p>No chapters available.</p>
//             )}
//           </div>
//         )}

//         <div className="card-grid">
//           {filteredChapters.map((chapter, idx) => (
//             <div key={chapter._id || idx} className="card">
//               <div className="book-info">
//                 <svg></svg>
//                 <h3>{chapter.title}</h3>
//                 <p>{chapter.description}</p>
//               </div>
//               <div className="book-actions">
//                 <div className="page-count">{chapter.totalPages} pages</div>
//                 <button
//                   onClick={() => navigate(`/chapter/${chapter._id}`)}
//                   className="navigate-button"
//                 >
//                   View Details
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {pagination && pagination.totalPages > 1 && (
//           <div className="pagination">
//             <button
//               disabled={pagination.currentPage === 1}
//               onClick={() => refetch({ page: pagination.currentPage - 1 })}
//             >
//               Previous
//             </button>
//             <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
//             <button
//               disabled={pagination.currentPage === pagination.totalPages}
//               onClick={() => refetch({ page: pagination.currentPage + 1 })}
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </main>

//       {filterOpen && (
//         <BookFilterModal
//           books={chapters}
//           selectedBooks={selectedChapters}
//           onClose={() => setFilterOpen(false)}
//           onToggle={toggleChapterSelection}
//         />
//       )}

//       <Footer />
//     </div>
//   );
// }
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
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
    <div className={`h-screen m-0 font-sans${filterOpen ? ' modal-open' : ''}`}>
      <style jsx>{`
        .auto-fit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 768px) {
          .auto-fit-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .auto-fit-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <div className="flex flex-col min-h-screen">
        <Header onSearchClick={() => setFilterOpen(true)} />

        <main className="p-8 max-w-[90%] mx-auto h-max flex-1 md:p-4">
          <h2 className="text-center text-[2.5rem] font-semibold mb-2 text-[#1f2937] md:text-[2rem]">
            Bird Disease Reference Library
          </h2>
          <p className="text-center text-[#6b7280] mb-8">
            Comprehensive guides to help you identify, understand, and treat common and rare bird diseases with ease.
          </p>

          {loading && (
            <div className="text-center mt-8">
              <p>Loading chapters...</p>
            </div>
          )}

          {error && (
            <div className="text-center mt-8">
              <p className="error">Error: {error}</p>
              <button 
                onClick={refetch} 
                className="mt-4 bg-[#2563eb] text-white py-1.5 px-4 border-0 rounded-md cursor-pointer hover:bg-[#1d4ed8]"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredChapters.length === 0 && (
            <div className="text-center mt-8">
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

          <div className="grid auto-fit-grid gap-6">
            {filteredChapters.map((chapter, idx) => (
              <div 
                key={chapter._id || idx} 
                className="bg-[#f3f0f0] rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.05)] p-6 flex flex-col justify-between transition-transform duration-200 ease-in-out items-center min-w-[150px] hover:-translate-y-1 max-[768px]:p-4 max-[480px]:w-full"
              >
                <div className="book-info">
                  <svg></svg>
                  <h3 className="text-[1.2rem] font-bold text-[#111827] mb-2 text-center max-[768px]:text-[1.1rem]">
                    {chapter.title}
                  </h3>
                  <p className="text-base text-[#4b5563] mb-4 text-center max-[768px]:text-[0.95rem]">
                    {chapter.description}
                  </p>
                </div>
                <div className="book-actions">
                  <div className="text-base text-[#4b4e52] text-center max-[768px]:text-[0.9rem]">
                    {chapter.diseaseCount} diseases
                  </div>
                  <button
                    onClick={() => navigate(`/chapter/${chapter._id}`)}
                    className="mt-4 bg-[#2d6a4f] text-white py-2 px-4 border-0 rounded-md cursor-pointer text-base w-full max-w-[200px] hover:bg-[#065f46] max-[768px]:text-[0.9rem]"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center gap-4 mt-8 flex-wrap max-[480px]:flex-col max-[480px]:gap-2">
              <button
                disabled={pagination.currentPage === 1}
                onClick={() => refetch({ page: pagination.currentPage - 1 })}
                className="bg-[#2d6a4f] text-white py-2 px-5 border-0 rounded-md cursor-pointer disabled:bg-[#9ca3af] disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="self-center text-base text-[#374151] max-[480px]:text-[0.9rem]">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              <button
                disabled={pagination.currentPage === pagination.totalPages}
                onClick={() => refetch({ page: pagination.currentPage + 1 })}
                className="bg-[#2d6a4f] text-white py-2 px-5 border-0 rounded-md cursor-pointer disabled:bg-[#9ca3af] disabled:cursor-not-allowed"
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
    </div>
  );
}