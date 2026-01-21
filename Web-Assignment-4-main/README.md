# Foodie MERN Application

## Introduction

The Foodie application is a full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** web application designed to showcase recipes, manage galleries, and allow admin users to manage content. The app started as a simple static site with hard-coded recipes and images, but it has been **converted into a fully dynamic MERN application**, with user authentication, admin dashboards, and a secure backend.

The application allows:

- Users to browse recipes, search, and view detailed instructions.
- Admins to manage users and recipes items from a secure dashboard.

---

## Project Structure

### Backend

The backend is built with **Node.js** and **Express.js** and provides a **RESTful API** for all operations. MongoDB is used as the database, and Mongoose handles the data modeling.

#### Key Backend Features

- **Authentication & Authorization**:
  - JWT-based authentication (`accessToken` + `refreshToken`).
  - Admin and user roles.
  - Protected routes for admin actions.
  
- **Recipe Management**:
  - CRUD operations for recipes.
  - Images stored in `/uploads` and served statically.

- **Security Features**:
  - `helmet` for headers and CSP.
  - `xss-clean` and `express-mongo-sanitize` to prevent injection attacks.
  - Rate-limiting for authentication endpoints.

- **Database Models**:
  - **User**: `name`, `email`, `password`, `role`, `refreshToken`.
  - **Recipe**: `title`, `description`, `ingredients`, `steps`, `image`, `owner`, `tags`.

---

### Frontend

The frontend is built with **React.js** and uses **React Router** for navigation. It interacts with the backend via fetch API.

#### Key Frontend Features

- Public pages:
  - Home, About, Contact, Recipes, Gallery, Blog.
- Recipes page:
  - Fetches recipes from the backend.
  - Maps recipe images either from backend or fallback local images.
  - Search functionality.
- Admin pages:
  - Admin login (`/login`).
  - Dashboard showing totals for Users, Recipes, and Gallery items.
  - Manage Recipes (`/dashboard/recipes`), Gallery (`/dashboard/gallery`), and Profile.

- Protected Routes:
  - `PrivateRoute` ensures only authenticated users can access admin pages.
  - Admin-only routes are protected by role checks.

---

## Requirements

### Backend

- Node.js >= 16
- MongoDB
- npm or yarn
- Environment variables:

```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
JWT_REFRESH_SECRET=<your_jwt_refresh_secret>
BASE_URL=http://localhost:5000
```

### Frontend

- Node.js >= 16
- npm or yarn

---

## Getting Started

### Backend

1. Clone the repository and navigate to backend folder:

```bash
cd backend
npm install
```

2. Create `.env` file with the environment variables (see above).

3. Seed the database with an admin user and sample data:

```bash
node seeder.js
```

4. Start the server:

```bash
npm run dev
```

Backend will run at `http://localhost:5000`.

---

### Frontend

1. Navigate to frontend folder:

```bash
cd frontend
npm install
```

2. Start the React app:

```bash
npm start
```

Frontend will run at `http://localhost:3000`.

---

## API Routes

### Auth Routes (`/api/auth`)

- `POST /register`: Register a new user (admin role can be assigned here).
- `POST /login`: Login with email & password.
- `POST /refresh`: Refresh access token using refresh token.
- `GET /me`: Get current user profile (requires auth).
- `PATCH /me`: Update current user profile (requires auth).

### Recipe Routes (`/api/recipes`)

- `GET /`: Fetch all recipes (supports pagination, search, sort).
- `GET /:id`: Fetch a single recipe.
- `POST /`: Create a new recipe (admin only).
- `PATCH /:id`: Update a recipe (admin only or owner).
- `DELETE /:id`: Delete a recipe (admin only or owner).

---

## How Data Works

- **MongoDB** stores all users, recipes, and gallery items.
- **Images** uploaded by admins are stored in `/uploads` and accessed via `BASE_URL/uploads/<filename>`.
- Recipes and gallery items are linked to their `owner` (admin who created them).
- Users are differentiated by `role` (`user` or `admin`) for authorization.

---

## Admin Dashboard

The admin dashboard provides:

- **Total Users**: Number of registered users.
- **Total Recipes**: Number of recipes in the system.
- Admin can navigate to manage recipes, manage gallery, and edit their profile.

---

## Security

- JWT authentication secures endpoints.
- Only admins can create, update, or delete content.
- Data validation, input sanitization, and XSS protection are implemented.
- `helmet` is used to enforce Content Security Policy and other headers.

---

## Demo Notes

- To demo, use seeded admin credentials:

```text
Email: admin@foodie.com
Password: password123
```

- Public users can browse recipes and gallery items without login.
- Admin users can log in and manage content.

---

## Future Enhancements

- Upload images directly from frontend.
- Add comments, ratings, and favorites for recipes.
- Implement advanced search and filters.
- User registration with email verification.
- Deployment-ready configuration.

---

## Authors

- Built by Syeda Shanzay Shah (23I-2016), Laiba Nasir (23I-2079) and Sarita Sangrez (23I-2088) as a full MERN stack project with admin management and dynamic content.

