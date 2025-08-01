# PhotoHawk Race Finder - Backend

Express.js backend server that acts as a CORS proxy for the PhotoHawk API.

## 🎯 Purpose

This backend server solves CORS (Cross-Origin Resource Sharing) issues when the frontend tries to access PhotoHawk's API directly from the browser. It acts as a proxy, forwarding requests to PhotoHawk's API with the proper headers.

## 🛠️ Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or start production server
npm start
```

## 📝 Environment Variables

Create a `.env` file in this directory (optional):

```env
PORT=3001
```

## 🚀 API Endpoints

### GET `/api/galleries/search`

Search for PhotoHawk galleries by event name.

**Query Parameters:**
- `text` (string): Event name to search for

**Example:**
```
GET /api/galleries/search?text=trilogy
```

### POST `/api/photos/search`

Search for photos within a specific gallery.

**Body:**
```json
{
  "slug": "gallery-slug",
  "groups": [{"selfie": null, "text": "1234"}],
  "text": "1234",
  "device": "desktop",
  "format": "jpg",
  "hostname": "gallery.photohawk.com"
}
```

## 🏗️ Architecture

```
Frontend Request → Backend Proxy → PhotoHawk API
                                      ↓
Frontend Response ← Backend Proxy ← PhotoHawk Response
```

### Key Features

1. **CORS Handling**: Adds proper CORS headers for frontend access
2. **Header Injection**: Adds required browser headers that PhotoHawk expects
3. **Error Handling**: Proper error responses and logging
4. **Request Forwarding**: Transparent proxy to PhotoHawk's API

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Configure:**
- Follow the prompts
- Set as Node.js project
- Use default settings

### Railway

1. **Connect Repository:**
- Link your GitHub repository to Railway
- Select the `backend` folder as the root

2. **Environment Variables:**
- Set `PORT` if needed (Railway provides this automatically)

### Render

1. **Create New Web Service:**
- Connect your GitHub repository
- Set build command: `npm install`
- Set start command: `npm start`

### Heroku

1. **Create Heroku App:**
```bash
heroku create your-app-name
```

2. **Deploy:**
```bash
git subtree push --prefix backend heroku main
```

## 📁 File Structure

```
backend/
├── server.js          # Main Express server
├── package.json       # Dependencies and scripts
├── .env               # Environment variables (optional)
└── README.md          # This file
```

## 🧪 Testing

Test the backend endpoints:

```bash
# Test gallery search
curl "http://localhost:3001/api/galleries/search?text=trilogy"

# Test photo search
curl -X POST http://localhost:3001/api/photos/search \
  -H "Content-Type: application/json" \
  -d '{"slug":"test-gallery","groups":[{"selfie":null,"text":"1234"}],"text":"1234","device":"desktop","format":"jpg","hostname":"test.photohawk.com"}'
```

## 🔧 Dependencies

- **express**: Fast, unopinionated web framework
- **cors**: Middleware for enabling CORS
- **node-fetch**: Lightweight HTTP client for making API requests

## 📊 Logging

The server logs:
- Incoming requests
- PhotoHawk API responses
- Error details for debugging

## ⚠️ Notes

- This backend must be deployed for the frontend to work in production
- The backend URL must be configured in the frontend's environment variables
- PhotoHawk's API requires specific headers that browsers don't send by default
- Keep the backend URL secure and don't expose unnecessary endpoints

## 🤝 Contributing

When contributing to the backend:

1. Test endpoints manually using curl or Postman
2. Ensure proper error handling
3. Maintain the existing header structure for PhotoHawk compatibility
4. Update this README if you add new endpoints 