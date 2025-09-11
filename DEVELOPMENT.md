# NutriVeda Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v13 or higher)
- npm or yarn

### Setup
1. Run the setup script:
   ```bash
   ./setup.sh
   ```

2. Start development servers:
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001
   - Demo login: doctor@nutriveda.com / doctor123!

## 📁 Project Structure

```
NutriVeda/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utilities
│   ├── migrations/         # Database migrations
│   └── seeds/              # Database seeds
├── frontend/               # Next.js React app
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utilities
│   │   └── types/         # TypeScript types
│   └── public/            # Static assets
└── docs/                  # Documentation
```

## 🔧 Development Commands

### Backend
```bash
cd backend

# Development
npm run dev          # Start with hot reload
npm run build        # Build TypeScript
npm run start        # Start production server

# Database
npm run migrate      # Run migrations
npm run seed         # Seed database
```

### Frontend
```bash
cd frontend

# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🗄️ Database

### Schema Overview
- **users**: Doctor authentication
- **patients**: Patient information and Ayurvedic assessments
- **foods**: Food database with nutritional and Ayurvedic properties
- **recipes**: Recipe management with ingredients
- **diet_charts**: Personalized diet plans
- **reports**: Patient progress tracking

### Migrations
Migrations are located in `backend/migrations/` and run automatically during setup.

### Seeding
Sample data includes:
- Demo doctor account
- Sample patients with different dosha types
- Food database with Ayurvedic properties

## 🎨 Frontend Architecture

### Key Features
- **Authentication**: JWT-based with React Context
- **Routing**: Next.js App Router
- **Styling**: Tailwind CSS with Ayurvedic color palette
- **State Management**: React hooks and Context API
- **API Integration**: Axios with interceptors

### Design System
- **Colors**: Saffron (primary), Forest Green (secondary), Turmeric (accent)
- **Typography**: Inter (sans-serif), Playfair Display (serif)
- **Components**: Reusable UI components with consistent styling

## 🔐 API Authentication

All API endpoints (except auth) require JWT token:
```javascript
Authorization: Bearer <token>
```

### Key Endpoints
- `POST /api/auth/login` - Doctor login
- `GET /api/patients` - List patients
- `GET /api/foods` - Search foods
- `POST /api/diet-charts` - Create diet chart

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Environment Variables

**Backend (.env)**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nutriveda
DB_USER=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
PORT=5001
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

**Frontend (.env.local)**
```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
```

### Deployment Options
- **Frontend**: Vercel, Netlify
- **Backend**: Railway, Render, AWS EC2
- **Database**: AWS RDS, Railway PostgreSQL

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check database credentials in .env
   - Verify database exists

2. **JWT Token Issues**
   - Check JWT_SECRET is set
   - Verify token format in requests

3. **CORS Errors**
   - Update FRONTEND_URL in backend .env
   - Check API URL in frontend .env.local

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check TypeScript errors
   - Verify all dependencies are installed

### Logs
- Backend logs: Console output in development
- Frontend logs: Browser console and Next.js terminal

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check this development guide
2. Review error logs
3. Open an issue in the repository
