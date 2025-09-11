# NutriVeda - Digital Ayurvedic Diet Charting Platform

A comprehensive full-stack web application that combines modern nutrition science with traditional Ayurvedic principles to create personalized diet charts for patients.

## 🌿 Features

- **Doctor Authentication**: Secure login system with JWT tokens
- **Patient Management**: Complete patient intake forms with Ayurvedic assessments
- **Smart Diet Generator**: AI-powered diet charts combining nutrition data with Ayurvedic principles
- **Food Database**: Comprehensive database with nutritional and Ayurvedic properties
- **Recipe Builder**: Create custom recipes with real-time nutritional analysis
- **Progress Tracking**: Monitor patient progress and generate reports
- **PDF Export**: Export diet charts and reports as PDF documents

## 🏗️ Tech Stack

### Frontend
- **Next.js 15** with TypeScript
- **Tailwind CSS** for styling
- **React Hook Form** for form management
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation

### Database
- **PostgreSQL** for data storage
- **pg** for database connectivity

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v13 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NutriVeda
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Database Setup**
   ```bash
   # Create PostgreSQL database
   createdb nutriveda
   
   # Run migrations (after setting up environment variables)
   cd ../backend
   npm run migrate
   ```

4. **Environment Configuration**
   
   Create `.env` file in the backend directory:
   ```env
   # Database
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=nutriveda
   DB_USER=your_username
   DB_PASSWORD=your_password
   
   # JWT
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=7d
   
   # Server
   PORT=5001
   NODE_ENV=development
   
   # Frontend URL (for CORS)
   FRONTEND_URL=http://localhost:3000
   ```

5. **Run the application**
   ```bash
   # Start backend server (from backend directory)
   npm run dev
   
   # Start frontend server (from frontend directory)
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001

## 📁 Project Structure

```
NutriVeda/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App router pages
│   │   ├── components/      # Reusable components
│   │   ├── lib/            # Utility functions
│   │   └── types/          # TypeScript type definitions
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Express.js backend API
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utility functions
│   ├── migrations/         # Database migrations
│   └── package.json
├── database/               # Database scripts and seeds
└── docs/                   # Documentation
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start with nodemon
npm run build        # Build TypeScript
npm run start        # Start production server
```

### Frontend Development
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📊 API Documentation

The API follows RESTful conventions. Key endpoints:

- `POST /api/auth/login` - Doctor authentication
- `GET /api/patients` - List patients
- `POST /api/patients` - Create patient
- `GET /api/foods` - Search foods
- `POST /api/diet-charts` - Generate diet chart
- `GET /api/reports/:patientId` - Patient reports

## 🎨 Design System

The application uses an Ayurvedic-inspired color palette:
- **Primary**: Saffron (#FF9933)
- **Secondary**: Forest Green (#228B22)
- **Accent**: Turmeric (#E4B429)
- **Neutral**: Beige (#F5F5DC)

## 🚀 Deployment

The application is designed to be cloud-ready and can be deployed on:
- **Frontend**: Vercel, Netlify
- **Backend**: Railway, Render, AWS EC2
- **Database**: AWS RDS, Railway PostgreSQL

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.
