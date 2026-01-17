# SkyStar CRM - Full Stack CRM System

A modern, full-stack CRM system built with Next.js 14, MongoDB, and NextAuth.js featuring role-based access control for SuperAdmin and Admin users.

## Features

### SuperAdmin Features
- ✅ Complete admin management (Create, Read, Update, Delete)
- ✅ View all admins with their details
- ✅ Toggle admin subscription status
- ✅ Block/Unblock admin accounts
- ✅ View admin credentials (email)
- ✅ Dashboard with statistics
- ✅ Modern, attractive Korean-style UI

### Admin Features
- ✅ Client management (Create, Read, Update, Delete)
- ✅ Multiple client statuses (Approved, Pending, Closed)
- ✅ Add unlimited remarks to each client
- ✅ Filter clients by status
- ✅ Dashboard with client statistics
- ✅ Beautiful, responsive interface

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB (with Mongoose ODM)
- **Authentication**: NextAuth.js with JWT
- **Password Hashing**: bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or MongoDB Atlas)

### Installation

1. Clone the repository and navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Update the MongoDB connection string in `.env.local` file or use the existing one:
```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

4. Seed the database with the SuperAdmin account:
```bash
npm run seed
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Default SuperAdmin Credentials

```
Email: superadmin@skystar.co.in
Password: superadmin123@
```

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth configuration
│   │   ├── superadmin/admins/      # SuperAdmin API routes
│   │   └── admin/clients/          # Admin API routes
│   ├── superadmin/dashboard/       # SuperAdmin dashboard
│   ├── admin/dashboard/            # Admin dashboard
│   ├── login/                      # Login page
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Home page (redirects)
├── components/
│   └── AuthProvider.tsx            # NextAuth session provider
├── lib/
│   ├── auth.ts                     # NextAuth options
│   └── db.ts                       # MongoDB connection
├── models/
│   ├── SuperAdmin.ts               # SuperAdmin model
│   ├── Admin.ts                    # Admin model
│   └── Client.ts                   # Client model
├── scripts/
│   └── seed.js                     # Database seeding script
└── types/
    └── next-auth.d.ts              # NextAuth type definitions
```

## Key Features Explained

### Authentication & Authorization
- Role-based access control (SuperAdmin and Admin)
- Secure password hashing with bcryptjs
- JWT-based session management
- Protected routes with NextAuth middleware

### SuperAdmin Capabilities
- Create admin accounts with credentials
- Manage admin subscriptions (activate/deactivate)
- Block/unblock admin access
- View all admins with complete details
- Dashboard with real-time statistics

### Admin Capabilities
- Full CRUD operations on clients
- Client status management (Approved, Pending, Closed)
- Multiple remarks per client with timestamps
- Filter and search functionality
- Statistics dashboard

### Client Management
- Client name and mobile number tracking
- Status tracking (Approved, Pending, Closed)
- Unlimited remarks with timestamps
- Complete audit trail

## API Routes

### SuperAdmin Routes
- `GET /api/superadmin/admins` - Get all admins
- `POST /api/superadmin/admins` - Create new admin
- `PATCH /api/superadmin/admins/[id]` - Update admin
- `DELETE /api/superadmin/admins/[id]` - Delete admin

### Admin Routes
- `GET /api/admin/clients` - Get all clients
- `POST /api/admin/clients` - Create new client
- `PATCH /api/admin/clients/[id]` - Update client
- `DELETE /api/admin/clients/[id]` - Delete client

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ Protected API routes
- ✅ Role-based access control
- ✅ Subscription-based access
- ✅ Admin blocking capability

## UI/UX Features

- ✅ Modern, clean Korean-style design
- ✅ Gradient color schemes
- ✅ Responsive layout
- ✅ Smooth transitions and animations
- ✅ Loading states
- ✅ Modal-based forms
- ✅ Real-time statistics
- ✅ Status badges with color coding

## Build for Production

```bash
npm run build
npm start
```

## License

MIT License

## Support

For support, email support@skystar.co.in

---

Built with ❤️ using Next.js and MongoDB
