# Project Overview

This project is built using Nuxt 4 and Vue 3. It allows users to browse games, search for games, and view detailed information about each game.

The application fetches game data from the Merkle Games API and displays it in a simple and responsive UI.

# Features

- Browse featured games
- Search the games
- Sort games by rating or release date
- View game details
- Display screenshots and artwork
- Show user reviews and ratings
- Responsive design for mobile, tablet, and desktop

# Tech Stack

- Frontend
- Nuxt 4.4.4
- Vue 3
- Vue Router
- Vite
- Styling
- SCSS
- Testing
- Vitest
- @vue/test-utils
- Utilities
- @nuxt/image for image optimization and lazy loading
- Architecture

I used a Service + Provide/Inject pattern in this project.

The main reason was to keep API logic in one place and avoid repeated API calls from components.

The GamesService handles:

API requests
Shared reactive state
Caching
Loading states
Error handling
Utility functions

Components only consume the data from the service.

# Games Service

The service is located in:

services/games-services.ts

The service contains:

Reactive refs for state management
Cache using Maps
API methods
Helper methods like image formatting and date formatting

I used caching so that already fetched games are reused instead of calling the API again.

For example:

If the user opens a game detail page and comes back to the home page, the game list is already available from cache.
This improves navigation speed and reduces unnecessary API calls.

# Provide and Inject

In app.vue, I provide the service globally.

All child components can inject and use the same service instance without prop drilling.

This helped keep components cleaner and easier to manage.

# Data Flow
Home Page

When the home page loads:

Check if games are already cached
If cached, use existing data
Otherwise fetch games from API
Store the response in cache
Render the games list

Search and sorting are handled in-memory without additional API calls.

# Game Detail Page

When a user opens a game detail page:

Check if game data already exists in cache
If available, use cached data
Otherwise fetch game details from API
Cache the response
Render game information, gallery, and reviews
State Management

I used Vue’s built-in ref() for reactive state instead of adding Pinia or Vuex.

Since the application size is manageable, the service layer was enough for handling shared state.

Styling

The project uses a centralized SCSS variables file:

assets/scss/_variables.scss

It contains:

- Colors
- Spacing values
- Typography settings
- Breakpoints
- Shadows and border radius

The variables are globally available through Nuxt configuration.

# Performance Optimizations

Some optimizations used in the project:

- API response caching
- Lazy loading images using @nuxt/image
- Route-based code splitting from Nuxt
- Reusable components
- SSR support from Nuxt
- Why I Chose This Approach

I wanted to keep the project simple, scalable, and easy to maintain.

Using a centralized service made it easier to:

- Reuse API logic
- Manage shared state
- Avoid duplicate requests
- Keep components focused on UI only

This structure also makes testing and future feature additions easier.

# Time Spent

I spent approximately 6 hours on this assignment.

This includes:

- Project setup and Nuxt configuration
- API integration and service architecture
- Building the listing and details pages
- Responsive UI development
- Code restructuring and cleanup
- Search and sorting functionality
- Documentation
- Testing and bug fixes
- Enhancements and performance optimizations
 