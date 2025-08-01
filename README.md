# PhotoHawk Race Finder

A centralized web application to search for race photos across multiple PhotoHawk galleries. Instead of manually browsing each photographer's gallery one by one, this app allows you to search all relevant galleries at once using just your event details and bib number.

![PhotoHawk Race Finder](https://img.shields.io/badge/PhotoHawk-Race%20Finder-orange?style=for-the-badge)

## ✨ Features

- **🔍 Centralized Search**: Search across multiple PhotoHawk galleries simultaneously
- **📅 Date-based Filtering**: Automatically finds events within ±1 day of your specified date
- **🎯 Bib Number Search**: Searches for your specific bib number in all relevant galleries
- **🖼️ Beautiful Gallery Display**: View all your photos in an organized, responsive layout
- **🔗 Direct Links**: Easy access to original galleries and full-size photos
- **📊 Search Statistics**: Shows total galleries searched vs. galleries with photos
- **🎨 PhotoHawk Branding**: Matches PhotoHawk's official color scheme
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🚀 How to Use

1. **📅 Enter Event Date**: Select the date when your race took place
2. **🏃 Enter Event Name**: Type keywords related to your event (e.g., "trilogy", "marathon", "5K")
3. **🔢 Enter Bib Number**: Your race bib number (e.g., "1234")
4. **🔍 Search**: Click "Search Photos" and wait for results

The app will:
- Search PhotoHawk for galleries matching your event name
- Filter results to events within 1 day of your specified date
- Search each relevant gallery for photos containing your bib number
- Display comprehensive search statistics
- Present all found photos in a unified interface

## 🛠️ Development Setup

This application consists of two parts: a **React frontend** and a **Node.js backend**.

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Backend Setup

The backend acts as a proxy to bypass CORS restrictions when calling PhotoHawk's API.

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
```

The backend will run on `http://localhost:3001`

#### Backend Environment Variables

Create a `.env` file in the `backend` directory (optional):

```env
PORT=3001
```

#### Backend Dependencies

- **Express**: Web server framework
- **CORS**: Cross-origin resource sharing
- **node-fetch**: HTTP client for API requests

### Frontend Setup

```bash
# Navigate to project root
cd ..

# Install dependencies
npm install

# Create environment file
echo "VITE_BACKEND_URL=http://localhost:3001" > .env

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5174`

### 🔧 Environment Variables

Create these files in your project root:

**`.env` (Development):**
```env
VITE_BACKEND_URL=http://localhost:3001
```

**`.env.production` (Production):**
```env
VITE_BACKEND_URL=https://your-backend-deployment.vercel.app
```

## 🚀 Deployment

### Backend Deployment (Vercel - Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy Backend:**
```bash
cd backend
vercel
```

3. **Note your backend URL** (e.g., `https://race-photos-backend.vercel.app`)

### Frontend Deployment (GitHub Pages)

1. **Update configuration:**
```bash
# Update package.json homepage
"homepage": "https://yourusername.github.io/race-photos"
```

2. **Update environment variables:**
```bash
# Update .env.production with your backend URL
VITE_BACKEND_URL=https://your-backend-deployment.vercel.app
```

3. **Install deployment dependencies:**
```bash
npm install --save-dev gh-pages
```

4. **Deploy:**
```bash
npm run deploy
```

5. **Enable GitHub Pages:**
   - Go to repository Settings > Pages
   - Select "Deploy from a branch"
   - Choose "gh-pages" branch

### Alternative Deployment Options

**Backend:**
- [Railway](https://railway.app) (Free tier available)
- [Render](https://render.com) (Free tier available)
- [Heroku](https://heroku.com)

**Frontend:**
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Surge.sh](https://surge.sh)

## 🏗️ Technical Architecture

### Frontend (React + TypeScript)
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Modern CSS with PhotoHawk branding
- **State Management**: React useState hooks
- **API Client**: Fetch API

### Backend (Node.js + Express)
- **Framework**: Express.js
- **Purpose**: CORS proxy for PhotoHawk API
- **Dependencies**: Minimal (express, cors, node-fetch)

### API Integration

**PhotoHawk APIs Used:**
- **Gallery Search**: `https://search.api.photohawk.com/galleries/list`
- **Photo Search**: `https://search.api.photohawk.com/galleries/search`

**Data Flow:**
1. Frontend → Backend (proxy)
2. Backend → PhotoHawk API
3. PhotoHawk API → Backend
4. Backend → Frontend

## 📁 Project Structure

```
race-photos/
├── backend/                  # Backend proxy server
│   ├── server.js            # Express server
│   ├── package.json         # Backend dependencies
│   └── README.md
├── src/                     # Frontend source code
│   ├── components/          # React components
│   │   ├── SearchForm.tsx   # Search input form
│   │   └── PhotoResults.tsx # Results display
│   ├── services/           # API services
│   │   └── photohawk.ts    # PhotoHawk API client
│   ├── App.tsx             # Main app component
│   ├── App.css             # Styling
│   └── main.tsx            # App entry point
├── public/                 # Static assets
├── .env                    # Environment variables (dev)
├── .env.production         # Environment variables (prod)
├── package.json            # Frontend dependencies
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```


## ⚠️ Disclaimer

This is an unofficial tool designed to improve the user experience of finding race photos on PhotoHawk. It respects PhotoHawk's existing infrastructure and simply provides a more convenient search interface. All PhotoHawk trademarks and branding belong to their respective owners.
