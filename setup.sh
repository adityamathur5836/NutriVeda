#!/bin/bash

# NutriVeda Setup Script
# This script sets up the complete NutriVeda application

echo "🌿 Setting up NutriVeda - Digital Ayurvedic Diet Charting Platform"
echo "=================================================================="

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    echo "   macOS: brew install postgresql"
    echo "   Ubuntu: sudo apt-get install postgresql postgresql-contrib"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v18 or higher)."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Create PostgreSQL database
echo "📊 Setting up PostgreSQL database..."
createdb nutriveda 2>/dev/null || echo "Database 'nutriveda' already exists"

# Setup backend
echo "🔧 Setting up backend..."
cd backend

# Install dependencies if not already installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Build the backend
echo "🏗️  Building backend..."
npm run build

# Run migrations
echo "🗄️  Running database migrations..."
node dist/utils/migrate.js

# Seed the database
echo "🌱 Seeding database with sample data..."
node dist/utils/seed.js

echo "✅ Backend setup complete"

# Setup frontend
echo "🎨 Setting up frontend..."
cd ../frontend

# Install dependencies if not already installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

echo "✅ Frontend setup complete"

# Go back to root
cd ..

echo ""
echo "🎉 NutriVeda setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Start the backend server:"
echo "   cd backend && npm run dev"
echo ""
echo "2. In a new terminal, start the frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "3. Open your browser and go to:"
echo "   http://localhost:3000"
echo ""
echo "4. Login with demo credentials:"
echo "   Email: doctor@nutriveda.com"
echo "   Password: doctor123!"
echo ""
echo "🔧 Configuration:"
echo "- Backend runs on: http://localhost:5001"
echo "- Frontend runs on: http://localhost:3000"
echo "- Database: PostgreSQL (nutriveda)"
echo ""
echo "📚 For more information, see README.md"
