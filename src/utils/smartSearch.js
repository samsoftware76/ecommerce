// Smart Search utility with basic NLP functionality
export class SmartSearch {
  constructor(products) {
    this.products = products;
    this.priceKeywords = {
      'under': 'max',
      'below': 'max', 
      'less than': 'max',
      'cheaper than': 'max',
      'over': 'min',
      'above': 'min',
      'more than': 'min',
      'expensive than': 'min'
    };
    
    this.categoryKeywords = {
      'shoes': ['shoes', 'sneakers', 'boots', 'footwear', 'running shoes'],
      'electronics': ['electronics', 'tech', 'gadgets', 'laptop', 'phone', 'smartphone', 'computer', 'camera', 'headphones'],
      'clothing': ['clothes', 'clothing', 'apparel', 'wear', 'jacket', 'jeans', 'shirt']
    };
    
    this.qualityKeywords = {
      'good': 4.0,
      'great': 4.3,
      'excellent': 4.5,
      'best': 4.7,
      'top': 4.7,
      'high': 4.5,
      'premium': 4.6
    };
  }

  // Parse natural language query and return search parameters
  parseQuery(query) {
    const lowerQuery = query.toLowerCase();
    const searchParams = {
      categories: [],
      priceRange: { min: 0, max: Infinity },
      minRating: 0,
      keywords: []
    };

    // Extract price information
    const priceMatches = lowerQuery.match(/\$?(\d+(?:\.\d{2})?)/g);
    if (priceMatches) {
      const prices = priceMatches.map(p => parseFloat(p.replace('$', '')));
      
      // Check for price range keywords
      Object.entries(this.priceKeywords).forEach(([keyword, type]) => {
        if (lowerQuery.includes(keyword)) {
          const priceIndex = lowerQuery.indexOf(keyword);
          const nearestPrice = this.findNearestPrice(lowerQuery, priceIndex, prices);
          if (nearestPrice) {
            if (type === 'max') {
              searchParams.priceRange.max = nearestPrice;
            } else {
              searchParams.priceRange.min = nearestPrice;
            }
          }
        }
      });
    }

    // Extract category information
    Object.entries(this.categoryKeywords).forEach(([category, keywords]) => {
      if (keywords.some(keyword => lowerQuery.includes(keyword))) {
        searchParams.categories.push(category);
      }
    });

    // Extract quality/rating information
    Object.entries(this.qualityKeywords).forEach(([keyword, minRating]) => {
      if (lowerQuery.includes(keyword)) {
        searchParams.minRating = Math.max(searchParams.minRating, minRating);
      }
    });

    // Handle review-related keywords
    if (lowerQuery.includes('review') || lowerQuery.includes('rated')) {
      searchParams.minRating = Math.max(searchParams.minRating, 4.0);
    }

    // Extract general keywords for text search
    const words = lowerQuery.split(/\s+/)
      .filter(word => 
        word.length > 2 && 
        !this.isStopWord(word) && 
        !word.match(/\$?\d+/) &&
        !Object.keys(this.priceKeywords).some(k => k.includes(word))
      );
    searchParams.keywords = words;

    return searchParams;
  }

  // Find the price value closest to a keyword in the query
  findNearestPrice(query, keywordIndex, prices) {
    if (prices.length === 0) return null;
    
    // Find price mentions and their positions
    const pricePattern = /\$?(\d+(?:\.\d{2})?)/g;
    let match;
    const pricePositions = [];
    
    while ((match = pricePattern.exec(query)) !== null) {
      pricePositions.push({
        price: parseFloat(match[1]),
        position: match.index
      });
    }

    if (pricePositions.length === 0) return prices[0];

    // Find the closest price to the keyword
    let closestPrice = pricePositions[0];
    let minDistance = Math.abs(pricePositions[0].position - keywordIndex);

    for (let i = 1; i < pricePositions.length; i++) {
      const distance = Math.abs(pricePositions[i].position - keywordIndex);
      if (distance < minDistance) {
        minDistance = distance;
        closestPrice = pricePositions[i];
      }
    }

    return closestPrice.price;
  }

  // Check if word is a common stop word
  isStopWord(word) {
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'me', 'show', 'find', 'get'];
    return stopWords.includes(word.toLowerCase());
  }

  // Main search function
  search(query) {
    if (!query || query.trim().length === 0) {
      return this.products;
    }

    const params = this.parseQuery(query);
    let results = [...this.products];

    // Filter by categories
    if (params.categories.length > 0) {
      results = results.filter(product => 
        params.categories.includes(product.category) ||
        params.categories.some(cat => 
          this.categoryKeywords[cat] && 
          this.categoryKeywords[cat].some(keyword => 
            product.title.toLowerCase().includes(keyword) ||
            product.description.toLowerCase().includes(keyword)
          )
        )
      );
    }

    // Filter by price range
    results = results.filter(product => 
      product.price >= params.priceRange.min && 
      product.price <= params.priceRange.max
    );

    // Filter by rating
    if (params.minRating > 0) {
      results = results.filter(product => product.rating >= params.minRating);
    }

    // Filter by keywords (fuzzy text search)
    if (params.keywords.length > 0) {
      results = results.filter(product => {
        const searchText = `${product.title} ${product.description} ${product.brand} ${product.features.join(' ')}`.toLowerCase();
        return params.keywords.some(keyword => 
          searchText.includes(keyword) || 
          this.fuzzyMatch(keyword, searchText)
        );
      });
    }

    // Sort by relevance (rating and price consideration)
    results.sort((a, b) => {
      // Higher rating gets priority
      const ratingDiff = b.rating - a.rating;
      if (Math.abs(ratingDiff) > 0.2) return ratingDiff;
      
      // If ratings are similar, consider price (lower price preferred for value)
      return a.price - b.price;
    });

    return results;
  }

  // Simple fuzzy matching
  fuzzyMatch(keyword, text) {
    if (keyword.length < 3) return false;
    
    // Check for partial matches
    for (let i = 0; i <= text.length - keyword.length; i++) {
      const substring = text.substring(i, i + keyword.length);
      let matches = 0;
      
      for (let j = 0; j < keyword.length; j++) {
        if (keyword[j] === substring[j]) {
          matches++;
        }
      }
      
      // Allow 1-2 character differences for fuzzy matching
      if (matches >= keyword.length - 1) {
        return true;
      }
    }
    
    return false;
  }

  // Get search suggestions based on partial input
  getSuggestions(query) {
    if (query.length < 2) return [];
    
    const suggestions = [
      "running shoes under $100",
      "electronics with good reviews",
      "laptops over $1000",
      "clothing under $60",
      "headphones with excellent rating",
      "cameras with premium quality",
      "shoes for running",
      "jackets under $150"
    ];

    return suggestions.filter(suggestion => 
      suggestion.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  }
}