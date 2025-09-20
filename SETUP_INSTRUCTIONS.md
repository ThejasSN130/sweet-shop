# Sweet Shop Management System - Setup Instructions

## Backend Setup

1. **Install Dependencies**

   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the backend directory with:

   ```
   MONGO_DB_URI=mongodb://localhost:27017/sweet-shop
   JWT_SECRET=your-super-secret-jwt-key-here
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system.

4. **Run Backend**
   ```bash
   npm run dev
   ```

## Frontend Setup

1. **Install Dependencies**

   ```bash
   cd frontend
   npm install
   ```

2. **Run Frontend**
   ```bash
   npm run dev
   ```

## Features Implemented

### Backend

- ✅ User authentication (register/login) with JWT
- ✅ User roles (user/admin)
- ✅ Sweet management CRUD operations
- ✅ Purchase functionality
- ✅ Search and filter sweets
- ✅ Protected routes with middleware
- ✅ CORS enabled for frontend communication

### Frontend

- ✅ React Router setup with protected routes
- ✅ Authentication context and state management
- ✅ Login and Register forms with validation
- ✅ Responsive Bootstrap UI
- ✅ Sweet display with cards
- ✅ Search functionality
- ✅ Purchase functionality
- ✅ Admin dashboard with CRUD operations
- ✅ Toast notifications
- ✅ Loading states and error handling

## Usage

1. **Register/Login**: Create an account or login
2. **Browse Sweets**: View all available sweets on the dashboard
3. **Search**: Use the search bar to find specific sweets
4. **Purchase**: Click purchase button to buy sweets (reduces quantity)
5. **Admin Features**: Admin users can add, edit, delete, and restock sweets

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Sweets

- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets
- `POST /api/sweets` - Add new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)
- `POST /api/sweets/:id/purchase` - Purchase sweet
- `POST /api/sweets/:id/restock` - Restock sweet (Admin only)

## Default Admin User

To create an admin user, you can either:

1. Register normally and manually update the role in the database
2. Use MongoDB Compass or similar tool to change user role to "admin"
