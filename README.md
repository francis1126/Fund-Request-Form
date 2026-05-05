# FTCC Fund Request Form System

A full-stack fund request management system built with React, TypeScript, Tailwind CSS (frontend) and Express, Prisma, MongoDB (backend).

## Features

- **User Authentication**: JWT-based authentication with role-based access control (requester, approver, admin)
- **Fund Request Management**: Create, view, edit, and delete fund requests
- **Approval Workflow**: Status tracking (pending, approved, rejected) with approval signatures
- **Dynamic Form**: Auto-calculating totals for items and estimated amounts
- **File Upload**: Support for document attachments
- **Email Notifications**: Automated notifications for submissions and status changes
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS

## Tech Stack

### Frontend
- React 19 with TypeScript
- Tailwind CSS
- React Router DOM
- Vite
- Fetch API

### Backend
- Express.js with TypeScript
- Prisma ORM
- MongoDB
- JWT Authentication
- Multer (file uploads)
- Nodemailer (email notifications)

## Project Structure

### Backend
```
backend/
├── app/
│   ├── modules/
│   │   ├── auth/          # Authentication module
│   │   ├── user/          # User management
│   │   ├── fundRequest/   # Fund request operations
│   │   └── file/          # File upload operations
│   ├── assets/            # Static files
│   ├── configuration/     # App configuration
│   ├── middleware/        # Auth, error, logger, role, upload middleware
│   ├── helper/            # JWT, password, email helpers
│   ├── prisma/            # Prisma schema
│   └── types/             # Global types
├── prisma/
│   └── schema.prisma      # Database schema
├── .env                   # Environment variables
└── package.json
```

### Frontend
```
frontend/
├── app/
│   ├── components/
│   │   ├── ui/            # Reusable UI components
│   │   ├── common/        # Shared components
│   │   ├── domain/        # Business-specific components
│   │   ├── module/        # Feature-based components
│   │   └── pages/         # Page-level components
│   ├── configuration/     # API config, constants
│   ├── hooks/             # Custom hooks
│   ├── routes/            # Route definitions
│   ├── services/          # API calls
│   ├── utils/             # Helper functions
│   ├── types/             # TypeScript types
│   ├── app.css            # Global styles
│   └── index.tsx          # Entry point
├── index.html
├── vite.config.ts
└── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="mongodb://localhost:27017/ftcc_fund_request"
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=FTCC Fund Request System <noreply@ftcc.com>
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./app/assets/files
```

4. Generate Prisma client:
```bash
npm run prisma:generate
```

5. Push schema to database:
```bash
npm run prisma:push
```

6. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, defaults to localhost:5000):
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Users
- `GET /api/users` - Get all users (protected)
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Fund Requests
- `GET /api/fund-requests` - Get all fund requests (protected)
- `GET /api/fund-requests/my` - Get my fund requests (protected)
- `GET /api/fund-requests/:id` - Get fund request by ID (protected)
- `GET /api/fund-requests/status/:status` - Get requests by status (protected)
- `POST /api/fund-requests` - Create fund request (protected)
- `PUT /api/fund-requests/:id` - Update fund request (protected)
- `DELETE /api/fund-requests/:id` - Delete fund request (protected)

### Files
- `POST /api/files` - Upload file (protected)
- `GET /api/files/fund-request/:fundRequestId` - Get files by fund request (protected)
- `DELETE /api/files/:id` - Delete file (protected)

## Database Schema

### User
- id, email, password, name, designation, department, role, createdAt, updatedAt

### FundRequest
- id, prfNo, date, requestingDepartment, requestedBy, designation, purpose, justification, estimatedAmount, receivedAmount, actualAmount, returnedAmount, status, signatures, userId, createdAt, updatedAt

### RequestItem
- id, fundRequestId, item, brand, description, qty, unitPrice, totalPrice, remarks

### Document
- id, fundRequestId, filename, originalName, mimeType, size, uploadedAt

### Approval
- id, fundRequestId, approverId, name, signature, date, approvalType

## User Roles

- **Requester**: Can create, view, and edit their own pending requests
- **Approver**: Can view pending requests, approve/reject, and edit amount fields
- **Admin**: Full access to all requests and user management

## Development

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Notes

- The application follows the standardized full-stack project structure with separation of concerns
- All API responses follow the format: `{ success: boolean, message: string, data?: any }`
- Authentication is required for all protected routes using JWT tokens
- File uploads are limited to 5MB and accept images and PDF documents
- Email notifications are configured but require valid SMTP credentials to work

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running and the DATABASE_URL is correct
2. **Prisma Client Not Generated**: Run `npm run prisma:generate`
3. **CORS Errors**: Check that the backend CORS configuration allows the frontend origin
4. **Authentication Errors**: Verify JWT_SECRET is set and tokens are being sent in the Authorization header
