import React, { useState, useEffect } from 'react';
import { Search, Calendar, Newspaper, TrendingUp, Clock, AlertCircle, Languages, X, ExternalLink, Grid, List, Sparkles, BarChart3, PieChart, Activity, Globe2, Zap, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [searchParams, setSearchParams] = useState({ keyword: '', date: '', language: 'en' });
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [layoutView, setLayoutView] = useState('list');
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [articlesPerPage] = useState(20);
  const [randomArticles, setRandomArticles] = useState([]);
  const [loadingRandom, setLoadingRandom] = useState(false);

  const trendingTopics = [
    { name: 'AI Technology', icon: '🤖', query: 'artificial intelligence' },
    { name: 'Climate Change', icon: '🌍', query: 'climate change' },
    { name: 'Cryptocurrency', icon: '₿', query: 'cryptocurrency' },
    { name: 'Space', icon: '🚀', query: 'space exploration' },
    { name: 'Health', icon: '💊', query: 'health' },
    { name: 'Economy', icon: '📈', query: 'economy' }
  ];

  const analyticsData = {
    stats: [
      { label: 'Total Articles', value: '2.4M+', icon: Globe2, gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
      { label: 'Active Sources', value: '1,200+', icon: Newspaper, gradient: 'linear-gradient(135deg, #10b981, #059669)' },
      { label: 'Languages', value: '50+', icon: Languages, gradient: 'linear-gradient(135deg, #f59e0b, #d97706)' },
      { label: 'Daily Updates', value: '500K+', icon: Zap, gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' }
    ],
    categories: [
      { name: 'Technology', value: 28, color: '#3b82f6' },
      { name: 'Business', value: 22, color: '#10b981' },
      { name: 'Politics', value: 18, color: '#ef4444' },
      { name: 'Sports', value: 15, color: '#f59e0b' },
      { name: 'Entertainment', value: 12, color: '#8b5cf6' },
      { name: 'Other', value: 5, color: '#6b7280' }
    ],
    topSources: [
      { name: 'Reuters', articles: '45K' },
      { name: 'BBC News', articles: '38K' },
      { name: 'CNN', articles: '35K' },
      { name: 'The Guardian', articles: '32K' },
      { name: 'TechCrunch', articles: '28K' }
    ],
    today: { breaking: 234, trending: 1247, mostRead: 'Global Climate Summit 2026' }
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async (customKeyword = null, page = 1) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setCurrentPage(page);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    try {
      const response = await axios.get('http://localhost:5000/api/news', {
        params: { 
          ...searchParams, 
          keyword: customKeyword || searchParams.keyword,
          page: page,
          pageSize: articlesPerPage
        }
      });
      if (response.data.success) {
        setArticles(response.data.articles);
        setTotalResults(response.data.totalResults);
        if (customKeyword) setSearchParams({ ...searchParams, keyword: customKeyword });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToDashboard = () => {
    setHasSearched(false);
    setArticles([]);
    setCurrentPage(1);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handleSearch(null, currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handleSearch(null, currentPage - 1);
    }
  };

  const handlePageClick = (pageNum) => {
    handleSearch(null, pageNum);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
  };

  const openModal = (article) => {
    setSelectedArticle(article);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedArticle(null);
    document.body.style.overflow = 'auto';
  };

  const totalPages = Math.ceil(totalResults / articlesPerPage);
  const startResult = (currentPage - 1) * articlesPerPage + 1;
  const endResult = Math.min(currentPage * articlesPerPage, totalResults);

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  if (showWelcome) {
    return (
      <div className="welcome-screen">
        <div className="welcome-content">
          <div className="icon-container">
            <div className="pulse-circle pulse-1"></div>
            <div className="pulse-circle pulse-2"></div>
            <Newspaper className="main-icon" size={80} />
          </div>
          <h1 className="welcome-title">GlobalPulse</h1>
          <p className="welcome-subtitle">Your Gateway to Global Information</p>
          <div className="loading-dots">
            <div className="dot dot-1"></div>
            <div className="dot dot-2"></div>
            <div className="dot dot-3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <Newspaper size={32} className="logo-icon" />
              <h1>GlobalPulse</h1>
            </div>
            <div className="live-badge">
              <TrendingUp size={20} />
              <span>Live Updates</span>
            </div>
          </div>
        </div>
      </header>

      <div className="search-section">
        <div className="container">
          <div className="search-grid">
            <div className="input-group">
              <Search className="input-icon" size={20} />
              <input
                type="text"
                placeholder="Search keywords..."
                value={searchParams.keyword}
                onChange={(e) => setSearchParams({ ...searchParams, keyword: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="search-input"
              />
            </div>
            <div className="input-group">
              <Calendar className="input-icon" size={20} />
              <input
                type="date"
                value={searchParams.date}
                onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                className="search-input"
              />
            </div>
            <div className="input-group">
              <Languages className="input-icon" size={20} />
              <select
                value={searchParams.language}
                onChange={(e) => setSearchParams({ ...searchParams, language: e.target.value })}
                className="search-input"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="it">Italian</option>
                <option value="pt">Portuguese</option>
              </select>
            </div>
            <button onClick={() => handleSearch()} className="search-button">
              Search News
            </button>
          </div>
        </div>
      </div>

      <div className="trending-section">
        <div className="container">
          <div className="trending-header">
            <Sparkles size={20} className="trending-icon" />
            <h2>Trending Topics</h2>
          </div>
          <div className="trending-topics">
            {trendingTopics.map((topic, i) => (
              <button key={i} className="trending-topic-btn" onClick={() => handleSearch(topic.query)}>
                <span className="topic-icon">{topic.icon}</span>
                <span className="topic-name">{topic.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {!hasSearched && (
        <div className="analytics-dashboard">
          <div className="container">
            <div className="welcome-message">
              <h2>Welcome to GlobalPulse!!!</h2>
              </div>
          </div>
        </div>
      )}

      {hasSearched && (
        <div className="results-container">
          <div className="container">
            <button onClick={handleBackToDashboard} className="back-to-dashboard-btn">
              <ArrowLeft size={20} />
              <span>Back to Dashboard</span>
            </button>

            {error && (
              <div className="error-message">
                <AlertCircle size={24} />
                <span>{error}</span>
              </div>
            )}

            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading articles...</p>
              </div>
            ) : articles.length > 0 ? (
              <>
                <div className="results-header">
                  <div>
                    <h2 className="results-title">{totalResults} Articles Found</h2>
                    <p className="results-subtitle">Showing {startResult}-{endResult} of {totalResults} results</p>
                  </div>
                  <div className="layout-toggle">
                    <button className={`layout-btn ${layoutView === 'list' ? 'active' : ''}`} onClick={() => setLayoutView('list')}>
                      <List size={20} />
                    </button>
                    <button className={`layout-btn ${layoutView === 'grid' ? 'active' : ''}`} onClick={() => setLayoutView('grid')}>
                      <Grid size={20} />
                    </button>
                  </div>
                </div>

                <div className={`results ${layoutView === 'grid' ? 'grid-view' : 'list-view'}`}>
                  {articles.map((article, i) => (
                    <div key={i} className="article-card" onClick={() => openModal(article)}>
                      {article.urlToImage && layoutView === 'grid' && (
                        <div className="article-image">
                          <img src={article.urlToImage} alt={article.title} />
                        </div>
                      )}
                      <div className="article-content">
                        <div className="article-header">
                          <h3 className="article-title">{article.title}</h3>
                          {layoutView === 'list' && <span className="trending-badge">TRENDING</span>}
                        </div>
                        <p className="article-description">{article.description}</p>
                        <div className="article-footer">
                          <div className="article-meta">
                            <span className="article-source">{article.source?.name}</span>
                            <div className="article-date">
                              <Clock size={16} />
                              {formatDate(article.publishedAt)}
                            </div>
                          </div>
                          <button className="preview-btn">Preview →</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button 
                      onClick={handlePrevPage} 
                      disabled={currentPage === 1}
                      className="pagination-btn"
                    >
                      <ChevronLeft size={20} />
                      <span>Previous</span>
                    </button>

                    <div className="pagination-numbers">
                      {getPageNumbers().map((page, index) => (
                        page === '...' ? (
                          <span key={index} className="pagination-dots">...</span>
                        ) : (
                          <button
                            key={index}
                            onClick={() => handlePageClick(page)}
                            className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                          >
                            {page}
                          </button>
                        )
                      ))}
                    </div>

                    <button 
                      onClick={handleNextPage} 
                      disabled={currentPage === totalPages}
                      className="pagination-btn"
                    >
                      <span>Next</span>
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <Newspaper size={80} className="empty-icon" />
                <h3>No Articles Found</h3>
                <p>Try different keywords or filters</p>
              </div>
            )}
          </div>
        </div>
      )}

      {selectedArticle && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>
            {selectedArticle.urlToImage && (
              <div className="modal-image">
                <img src={selectedArticle.urlToImage} alt={selectedArticle.title} />
              </div>
            )}
            <div className="modal-body">
              <div className="modal-meta">
                <span className="modal-source">{selectedArticle.source?.name}</span>
                <span className="modal-date">{formatDate(selectedArticle.publishedAt)}</span>
              </div>
              <h2 className="modal-title">{selectedArticle.title}</h2>
              <p className="modal-description">{selectedArticle.description}</p>
              {selectedArticle.content && (
                <div className="modal-content-text">
                  <p>{selectedArticle.content}</p>
                </div>
              )}
              <a href={selectedArticle.url} target="_blank" rel="noopener noreferrer" className="modal-read-full">
                <ExternalLink size={18} />
                Read Full Article
              </a>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container">
          <p>© 2026 GlobalPulse. Your trusted source for global news.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;