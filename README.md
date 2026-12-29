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

Backend URL-https://fsd3-mt2-backend-5cqs.onrender.com
Frontend URL-https://fsd3-mt2-frontend-bdjc.onrender.com
