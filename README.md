# Campus Lost and Found Portal

A full-stack web application built for the Full Stack Development (FSD-3) MT2 practical examination. It helps students report lost or found items on campus, search and filter existing reports, and update item status once claimed or returned.

Submitted by: **Akanksha Prajapati** (Roll No: `2500320100118`)

## Live Deployment

- Frontend URL: _Will be updated after Render deployment_
- Backend API URL: _Will be updated after Render deployment_

## Tech Stack

- Frontend: React.js (Vite), React Router, Fetch API, CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose (`CampusLostFoundDB`, collection `items`)

## Project Structure

```
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Item.js
│   ├── controllers/
│   │   ├── item.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── render.yaml
└── README.md
```

## API Endpoints

### Items
- `POST /api/items` - Create a new lost or found item report
- `GET /api/items` - Get all item reports (supports `search`, `reportType`, `category`, and `status` query params)
- `GET /api/items/:id` - Get details of a single item report
- `PUT /api/items/:id` - Update item details or status (`Open`, `Claimed`, `Returned`)
- `DELETE /api/items/:id` - Delete an item report

### Dashboard
- `GET /api/dashboard` - Get summary counts (total, lost, found, open, claimed, returned)

## Running Locally

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Make sure `frontend/.env` points to your backend API:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

## Deploying on Render

1. Push this repository to GitHub.
2. In Render, create a **Web Service** for the backend:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `MONGODB_URI`, `CLIENT_URL`
3. Create a **Static Site** for the frontend:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_URL` (set to your backend URL ending in `/api`)
   - Rewrite Rule: `/*` -> `/index.html`
4. Copy the live frontend URL into `CLIENT_URL` on the backend service and redeploy if needed.
