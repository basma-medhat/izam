# Pokédex - Frontend Assessment

A responsive Pokémon browser built with React + TypeScript that allows users to explore and discover Pokémon with two different viewing modes. Features advanced state management with React Query for optimal performance and user experience.

## 🚀 Features

### Core Functionality

- **Grid View of Pokémon**: Display Pokémon cards with names and sprites
- **Two View Modes**:
  - **Pagination View**: Navigate through pages with pagination controls
  - **Load More View**: Infinite scroll with "Load More" button
- **Dedicated Detail Page**: Click any Pokémon to view detailed information
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### Pokémon Details Include

- Name and Pokédex number
- Official artwork sprite
- Height and weight
- Types with color-coded badges
- Base stats with visual progress bars
- Abilities (including hidden abilities)
- Base experience

### User Experience

- **Loading States**: Spinners and loading indicators
- **Error Handling**: Graceful error messages with retry options
- **Responsive Grid**: Adapts to different screen sizes
- **Smooth Navigation**: Clean routing between list and detail views
- **Smart Caching**: React Query provides intelligent caching and background updates

## 🛠️ Tech Stack

- **React 19.1.1** - Latest React with modern features
- **TypeScript** - Type-safe development
- **React Router DOM** - Client-side routing
- **React Query (TanStack Query)** - Advanced state management and caching
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **PokeAPI** - Public Pokémon data API

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full grid layout with optimal spacing
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single column layout with touch-friendly interactions

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with gradient backgrounds
- **Color-coded Types**: Each Pokémon type has its own color
- **Smooth Animations**: Hover effects and transitions
- **Accessible**: Proper contrast ratios and keyboard navigation

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd izam
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PokemonCard.tsx
│   ├── Pagination.tsx
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── pages/              # Main application pages
│   ├── PokemonList.tsx
│   └── PokemonDetail.tsx
├── hooks/              # Custom React hooks
│   ├── usePokemonQueries.ts
│   └── usePokemonListWithReactQuery.ts
├── services/           # API and external services
│   └── pokemonApi.ts
├── types/              # TypeScript type definitions
│   └── pokemon.ts
├── utils/              # Utility functions
│   ├── reactQuery.ts
│   ├── cn.ts
│   ├── pagination.ts
│   └── pokemon.ts
├── constants/          # Application constants
│   └── pokemon.ts
├── context/            # React context providers
│   └── ViewModeContext.tsx
└── App.tsx            # Main application component
```

## 🔗 API Integration

The application uses the [PokeAPI](https://pokeapi.co/) to fetch Pokémon data:

- **List Endpoint**: `GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
- **Detail Endpoint**: `GET https://pokeapi.co/api/v2/pokemon/{id}`

## ⚡ React Query Implementation

The application leverages React Query for advanced state management:

### Key Features
- **Intelligent Caching**: Automatic caching with configurable stale times
- **Background Updates**: Seamless data synchronization
- **Error Handling**: Built-in error states and retry mechanisms
- **Loading States**: Automatic loading state management
- **Optimistic Updates**: Immediate UI feedback

### Query Configuration
- **Stale Time**: 5 minutes for lists, 10 minutes for details
- **Cache Time**: 10 minutes for all queries
- **Retry Logic**: 3 attempts for failed requests
- **Background Refetching**: Disabled for better UX

## 🎯 Assessment Requirements Met

✅ **React + TypeScript**: Full TypeScript implementation with proper typing  
✅ **Two View Modes**: Pagination and Load More functionality  
✅ **Dedicated Detail Page**: Separate route for Pokémon details  
✅ **Responsive Design**: Works across all device sizes  
✅ **Loading States**: Proper loading indicators  
✅ **Error Handling**: Error messages with retry functionality  
✅ **Clean Code Structure**: Modular, testable components  
✅ **API Integration**: PokeAPI integration with proper error handling  
✅ **Advanced State Management**: React Query for optimal performance  
✅ **Code Quality**: Clean, maintainable codebase without unnecessary comments

## 🚀 Deployment

The application is ready for deployment on:

- **Vercel**: Recommended for React applications
- **Netlify**: Easy deployment with Git integration
- **Cloudflare Pages**: Fast global CDN

### Build for Production

```bash
npm run build
```

## 📝 Recent Improvements

- ✅ **React Query Integration**: Advanced caching and state management
- ✅ **Code Cleanup**: Removed unused hooks and comments
- ✅ **Performance Optimization**: Intelligent caching and background updates
- ✅ **Better Error Handling**: Comprehensive error states and retry logic
- ✅ **Type Safety**: Enhanced TypeScript implementations

## 🤝 Contributing

This is a frontend assessment project. For any questions or feedback, please refer to the assessment requirements.

## 📄 License

This project is created for frontend assessment purposes.
