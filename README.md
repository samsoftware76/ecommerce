# AI-Enhanced E-commerce Product Catalog

## 🧪 AI Developer Test Implementation

This project demonstrates an AI-enhanced e-commerce experience with **Smart Product Search** functionality using Natural Language Processing (NLP).

## 🚀 Features

### 1. Product Catalog Viewer
- Display of 10 carefully curated sample products
- Product fields: name, price, category, description, rating, brand, features
- Basic category filtering (Shoes, Electronics, Clothing)
- Responsive card-based layout

### 2. AI Feature: Smart Product Search (NLP) 🧠
**Natural Language Search** that understands queries like:
- "running shoes under $100 with good reviews"
- "electronics over $200"
- "laptops with excellent rating"
- "clothing under $70"

#### NLP Capabilities:
- **Price Range Detection**: Understands "under", "below", "over", "above", "less than", "more than"
- **Category Recognition**: Maps natural language to product categories
- **Quality Filtering**: Interprets "good", "great", "excellent", "premium" to rating thresholds
- **Fuzzy Text Matching**: Handles typos and partial matches
- **Auto-suggestions**: Provides search suggestions as you type
- **Quick Search**: Pre-defined common search patterns

## 🛠️ Tools & Libraries Used

### Core Technologies:
- **React 18.2.0** - Frontend framework
- **Redux & React-Redux** - State management
- **React Router DOM** - Navigation
- **Bootstrap 5** - UI styling

### AI/NLP Implementation:
- **Custom NLP Engine** (`src/utils/smartSearch.js`)
  - Text parsing and tokenization
  - Price range extraction with regex
  - Category keyword mapping
  - Quality/rating interpretation
  - Fuzzy string matching algorithm

### Additional Libraries:
- **React Hot Toast** - Notifications
- **React Loading Skeleton** - Loading states
- **Font Awesome** - Icons

## 📁 Project Structure

```
src/
├── components/
│   ├── Products.jsx          # Main product catalog component
│   ├── SmartSearch.jsx       # AI search interface
│   └── ...
├── data/
│   └── products.js           # Static product catalog (10 items)
├── utils/
│   └── smartSearch.js        # NLP search engine
└── ...
```

## 🏃‍♂️ How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the project
```bash
git clone https://dredsoftlabs-admin@bitbucket.org/dredsoftlabs/ecommerce.git
cd ecommerce
```

2. Install dependencies
```bash
npm install --legacy-peer-deps
```

3. Start the application
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 🧪 Testing the AI Search

Try these example searches:
- `running shoes under $100`
- `electronics with good reviews`
- `laptops over $1000`
- `clothing under $60`
- `headphones with excellent rating`
- `premium cameras`

## 💎 Notable Assumptions & Design Decisions

1. **Static Data**: Used a curated static dataset instead of external APIs for reliability and speed
2. **Client-side NLP**: Implemented search logic on the frontend to avoid external API dependencies
3. **Basic NLP**: Used rule-based NLP instead of ML models for simplicity and immediate functionality
4. **Price Currency**: Assumed USD pricing throughout the application
5. **Rating Scale**: Used 0-5 star rating system
6. **Category Mapping**: Limited to 3 main categories (shoes, electronics, clothing) for focused demonstration

## 🚀 Blockchain Integration Potential (Bonus)

The AI search system could be enhanced with blockchain features:

**Token-Gated Pricing**: Premium search features could be unlocked using ERC-20 tokens, where token holders get access to advanced AI recommendations or exclusive product discounts based on their search behavior.

**On-Chain User Preferences**: User search patterns and preferences could be stored on-chain using IPFS, creating a decentralized profile that enables personalized AI recommendations across different platforms while maintaining user privacy.

**Loyalty Smart Contracts**: A smart contract could reward users with tokens based on their search engagement and purchases, with AI algorithms analyzing on-chain transaction history to provide increasingly accurate product suggestions and dynamic pricing based on user loyalty levels.

## 🔧 Development Notes

- Application includes both frontend React app and backend API server
- The smart search processes queries entirely on the client side
- All product images are sourced from Unsplash for consistency
- Error handling implemented for edge cases in search queries
