import React, { useState, useEffect } from 'react';
import { SmartSearch } from '../utils/smartSearch';

const SmartSearchComponent = ({ products, onResults }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchEngine] = useState(new SmartSearch(products));

  useEffect(() => {
    if (query.length > 1) {
      const newSuggestions = searchEngine.getSuggestions(query);
      setSuggestions(newSuggestions);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query, searchEngine]);

  const handleSearch = (searchQuery = query) => {
    const results = searchEngine.search(searchQuery);
    onResults(results, searchQuery);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleClear = () => {
    setQuery('');
    onResults(products, '');
    setShowSuggestions(false);
  };

  return (
    <div className="smart-search-container mb-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">
                <i className="fa fa-search me-2"></i>
                Smart Product Search
              </h5>
              <p className="text-muted text-center small mb-3">
                Try: "running shoes under $100 with good reviews" or "electronics over $200"
              </p>
              
              <div className="input-group position-relative">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Search for products using natural language..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setShowSuggestions(suggestions.length > 0)}
                />
                <button 
                  className="btn btn-primary"
                  type="button"
                  onClick={() => handleSearch()}
                >
                  <i className="fa fa-search"></i>
                </button>
                {query && (
                  <button 
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={handleClear}
                    style={{ marginLeft: '5px' }}
                  >
                    <i className="fa fa-times"></i>
                  </button>
                )}
                
                {/* Suggestions dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="position-absolute w-100 mt-1" style={{ top: '100%', zIndex: 1000 }}>
                    <div className="card shadow">
                      <div className="card-body p-2">
                        {suggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="suggestion-item p-2 rounded cursor-pointer"
                            style={{
                              cursor: 'pointer',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            <i className="fa fa-search text-muted me-2"></i>
                            {suggestion}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Quick search buttons */}
              <div className="mt-3 text-center">
                <small className="text-muted me-2">Quick searches:</small>
                {[
                  "shoes under $100",
                  "electronics with good reviews", 
                  "clothing under $70"
                ].map((quickSearch, index) => (
                  <button
                    key={index}
                    className="btn btn-outline-primary btn-sm me-2 mb-1"
                    onClick={() => handleSuggestionClick(quickSearch)}
                  >
                    {quickSearch}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartSearchComponent;