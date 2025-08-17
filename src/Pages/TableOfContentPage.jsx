
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { getBookPages } from '../api/Books.Api';


const TableOfContentPage = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookInfo, setBookInfo] = useState(null);

  useEffect(() => {
    const fetchPages = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getBookPages(bookId);
        setPages(data);
        
        if (data && data.length > 0) {
          setBookInfo({
            title: data[0].bookTitle || "Unknown Book",
            totalPages: data.length
          });
        }
      } catch (err) {
        console.error("Failed to fetch book pages for table of contents", err);
        setError("Failed to load table of contents. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (bookId) {
      fetchPages();
    }
  }, [bookId]);

  const handleBackToBooks = () => {
    navigate('/books');
  };

  const handleGoToPage = (pageNumber) => {
    navigate(`/book/${bookId}?page=${pageNumber}`);
  };

  const handleReadBook = () => {
    navigate(`/book/${bookId}`);
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="toc-container">
          <div className="loading-state">
            <p>Loading table of contents...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="toc-container">
          <div className="error-state">
            <p style={{ color: 'red' }}>{error}</p>
            <button onClick={handleBackToBooks} className="nav-button">
              ← Back to Books
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="toc-container">
        {/* Navigation breadcrumb */}
        <div className="breadcrumb">
          <button onClick={handleBackToBooks} className="breadcrumb-link">
            ← Back to Books
          </button>
          {bookInfo && (
            <>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">{bookInfo.title}</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">Contents</span>
            </>
          )}
        </div>

        {/* Book header */}
        <div className="toc-header">
          <h1 className="toc-title">Table of Contents</h1>
          {bookInfo && (
            <div className="book-info">
              <h2 className="book-title">{bookInfo.title}</h2>
              <p className="book-stats">{bookInfo.totalPages} pages</p>
            </div>
          )}
          <div className="toc-actions">
            <button onClick={handleReadBook} className="action-button primary">
            Start Reading
            </button>
          </div>
        </div>

        {/* Table of contents list */}
        <div className="toc-content">
          {pages.length > 0 ? (
            <div className="toc-list">
              {pages.map((page, index) => (
                <div key={page.pageNumber || index} className="toc-item">
                  <div className="toc-item-content">
                    <h3 className="toc-item-title">
                      Page {page.pageNumber}
                      {page.title && ` - ${page.title}`}
                    </h3>
                    {page.content && (
                      <p className="toc-item-preview">
                        {page.content.substring(0, 150)}
                        {page.content.length > 150 ? '...' : ''}
                      </p>
                    )}
                  </div>
                  <div className="toc-item-actions">
                    <button 
                      onClick={() => handleGoToPage(page.pageNumber)}
                      className="toc-nav-button"
                    >
                      Go to Page →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-content">
              <p>No pages found for this book.</p>
            </div>
          )}
        </div>

        
        <div className="toc-footer">
          <div className="quick-nav">
            <button onClick={handleBackToBooks} className="nav-button secondary">
              ← Back to Library
            </button>
            <button onClick={handleReadBook} className="nav-button primary">
              Start Reading →
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TableOfContentPage;