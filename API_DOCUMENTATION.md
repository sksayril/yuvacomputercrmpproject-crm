# SkyStar CRM - API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All API routes (except login) require authentication via NextAuth.js session. The session is automatically managed through cookies after successful login.

### Authentication Headers
```
Cookie: next-auth.session-token=<token>
```

---

## Authentication Endpoints

### 1. Login (NextAuth)
```
POST /api/auth/signin
```

**Description:** Authenticate user and create session

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (Success):**
```json
{
  "url": "/"
}
```

**Response (Error):**
```json
{
  "error": "Invalid email or password"
}
```

**Possible Errors:**
- `"Invalid credentials"` - Missing email or password
- `"Invalid email or password"` - Wrong credentials
- `"Your account has been blocked"` - Admin account is blocked
- `"Your subscription is not active"` - Admin subscription inactive

---

### 2. Logout
```
POST /api/auth/signout
```

**Description:** Destroy session and logout user

**Response:**
```json
{
  "url": "/login"
}
```

---

### 3. Get Session
```
GET /api/auth/session
```

**Description:** Get current user session

**Response:**
```json
{
  "user": {
    "id": "string",
    "email": "string",
    "name": "string",
    "role": "superadmin" | "admin"
  },
  "expires": "ISO 8601 date string"
}
```

---

## SuperAdmin Endpoints

### 1. Get All Admins
```
GET /api/superadmin/admins
```

**Description:** Retrieve list of all admin users

**Authentication:** Required (SuperAdmin only)

**Response (Success):**
```json
{
  "admins": [
    {
      "_id": "string",
      "name": "string",
      "email": "string",
      "role": "admin",
      "isSubscribed": boolean,
      "isBlocked": boolean,
      "subscriptionEndDate": "ISO 8601 date string" | null,
      "createdBy": "string",
      "createdAt": "ISO 8601 date string",
      "updatedAt": "ISO 8601 date string"
    }
  ]
}
```

**Response (Error):**
```json
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized (not SuperAdmin)
- `500` - Internal server error

---

### 2. Create Admin
```
POST /api/superadmin/admins
```

**Description:** Create a new admin user

**Authentication:** Required (SuperAdmin only)

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (required)",
  "password": "string (required)",
  "isSubscribed": boolean (optional, default: true),
  "subscriptionEndDate": "ISO 8601 date string (optional)"
}
```

**Example Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePass123",
  "isSubscribed": true,
  "subscriptionEndDate": "2024-12-31T23:59:59Z"
}
```

**Response (Success):**
```json
{
  "admin": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "isSubscribed": boolean,
    "isBlocked": boolean,
    "subscriptionEndDate": "ISO 8601 date string" | null,
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string"
  }
}
```

**Response (Error):**
```json
{
  "error": "Missing required fields"
}
// OR
{
  "error": "Email already exists"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `201` - Created successfully
- `400` - Bad request (missing fields or duplicate email)
- `401` - Unauthorized (not SuperAdmin)
- `500` - Internal server error

**Notes:**
- Password is automatically hashed using bcrypt before storage
- Email is converted to lowercase and trimmed
- `createdBy` is automatically set to current SuperAdmin's ID

---

### 3. Update Admin
```
PATCH /api/superadmin/admins/[id]
```

**Description:** Update admin user details

**Authentication:** Required (SuperAdmin only)

**URL Parameters:**
- `id` - Admin's MongoDB ObjectId

**Request Body:** (all fields optional)
```json
{
  "name": "string (optional)",
  "isSubscribed": boolean (optional),
  "isBlocked": boolean (optional),
  "subscriptionEndDate": "ISO 8601 date string (optional)"
}
```

**Example Request:**
```json
{
  "isSubscribed": false,
  "isBlocked": true
}
```

**Response (Success):**
```json
{
  "admin": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "role": "admin",
    "isSubscribed": boolean,
    "isBlocked": boolean,
    "subscriptionEndDate": "ISO 8601 date string" | null,
    "createdBy": "string",
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string"
  }
}
```

**Response (Error):**
```json
{
  "error": "Admin not found"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Updated successfully
- `401` - Unauthorized (not SuperAdmin)
- `404` - Admin not found
- `500` - Internal server error

**Notes:**
- Password field is excluded from response for security
- Only provided fields will be updated

---

### 4. Delete Admin
```
DELETE /api/superadmin/admins/[id]
```

**Description:** Delete an admin user

**Authentication:** Required (SuperAdmin only)

**URL Parameters:**
- `id` - Admin's MongoDB ObjectId

**Response (Success):**
```json
{
  "message": "Admin deleted successfully"
}
```

**Response (Error):**
```json
{
  "error": "Admin not found"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Deleted successfully
- `401` - Unauthorized (not SuperAdmin)
- `404` - Admin not found
- `500` - Internal server error

**Notes:**
- Deleting an admin does NOT automatically delete their clients
- Clients will remain in the database but may become orphaned

---

## Admin Endpoints

### 1. Get All Clients
```
GET /api/admin/clients
```

**Description:** Retrieve list of all clients created by the authenticated admin

**Authentication:** Required (Admin only)

**Response (Success):**
```json
{
  "clients": [
    {
      "_id": "string",
      "name": "string",
      "mobileNumber": "string",
      "status": "approved" | "pending" | "closed",
      "remarks": [
        {
          "text": "string",
          "createdAt": "ISO 8601 date string",
          "_id": "string"
        }
      ],
      "adminId": "string",
      "createdAt": "ISO 8601 date string",
      "updatedAt": "ISO 8601 date string"
    }
  ]
}
```

**Response (Error):**
```json
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized (not Admin)
- `500` - Internal server error

**Notes:**
- Only returns clients belonging to the authenticated admin
- Clients are sorted by creation date (newest first)

---

### 2. Create Client
```
POST /api/admin/clients
```

**Description:** Create a new client

**Authentication:** Required (Admin only)

**Request Body:**
```json
{
  "name": "string (required)",
  "mobileNumber": "string (required)",
  "status": "approved" | "pending" | "closed" (optional, default: "pending"),
  "remark": "string (optional)"
}
```

**Example Request:**
```json
{
  "name": "Jane Smith",
  "mobileNumber": "+1234567890",
  "status": "pending",
  "remark": "Initial contact - interested in product"
}
```

**Response (Success):**
```json
{
  "client": {
    "_id": "string",
    "name": "string",
    "mobileNumber": "string",
    "status": "approved" | "pending" | "closed",
    "remarks": [
      {
        "text": "string",
        "createdAt": "ISO 8601 date string",
        "_id": "string"
      }
    ],
    "adminId": "string",
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string"
  }
}
```

**Response (Error):**
```json
{
  "error": "Missing required fields"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `201` - Created successfully
- `400` - Bad request (missing required fields)
- `401` - Unauthorized (not Admin)
- `500` - Internal server error

**Notes:**
- `adminId` is automatically set to authenticated admin's ID
- If `remark` is provided, it's added as the first remark
- Name and mobile number are trimmed of whitespace

---

### 3. Update Client
```
PATCH /api/admin/clients/[id]
```

**Description:** Update client details and/or add new remark

**Authentication:** Required (Admin only)

**URL Parameters:**
- `id` - Client's MongoDB ObjectId

**Request Body:** (all fields optional)
```json
{
  "name": "string (optional)",
  "mobileNumber": "string (optional)",
  "status": "approved" | "pending" | "closed" (optional)",
  "newRemark": "string (optional)"
}
```

**Example Request:**
```json
{
  "status": "approved",
  "newRemark": "Client approved after verification"
}
```

**Response (Success):**
```json
{
  "client": {
    "_id": "string",
    "name": "string",
    "mobileNumber": "string",
    "status": "approved" | "pending" | "closed",
    "remarks": [
      {
        "text": "string",
        "createdAt": "ISO 8601 date string",
        "_id": "string"
      }
    ],
    "adminId": "string",
    "createdAt": "ISO 8601 date string",
    "updatedAt": "ISO 8601 date string"
  }
}
```

**Response (Error):**
```json
{
  "error": "Client not found"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Updated successfully
- `401` - Unauthorized (not Admin)
- `404` - Client not found or doesn't belong to admin
- `500` - Internal server error

**Notes:**
- Admin can only update their own clients
- `newRemark` is appended to existing remarks array
- Previous remarks are preserved
- Only provided fields will be updated

---

### 4. Delete Client
```
DELETE /api/admin/clients/[id]
```

**Description:** Delete a client

**Authentication:** Required (Admin only)

**URL Parameters:**
- `id` - Client's MongoDB ObjectId

**Response (Success):**
```json
{
  "message": "Client deleted successfully"
}
```

**Response (Error):**
```json
{
  "error": "Client not found"
}
// OR
{
  "error": "Unauthorized"
}
```

**Status Codes:**
- `200` - Deleted successfully
- `401` - Unauthorized (not Admin)
- `404` - Client not found or doesn't belong to admin
- `500` - Internal server error

**Notes:**
- Admin can only delete their own clients
- All remarks associated with the client are also deleted

---

## Data Models

### SuperAdmin Model
```typescript
{
  _id: ObjectId,
  email: string,           // unique, lowercase, trimmed
  password: string,        // bcrypt hashed
  name: string,
  role: "superadmin",      // immutable
  createdAt: Date,         // auto-generated
  updatedAt: Date          // auto-generated
}
```

---

### Admin Model
```typescript
{
  _id: ObjectId,
  email: string,           // unique, lowercase, trimmed
  password: string,        // bcrypt hashed
  name: string,
  role: "admin",           // immutable
  isSubscribed: boolean,   // default: true
  isBlocked: boolean,      // default: false
  subscriptionEndDate?: Date,
  createdBy: ObjectId,     // reference to SuperAdmin
  createdAt: Date,         // auto-generated
  updatedAt: Date          // auto-generated
}
```

---

### Client Model
```typescript
{
  _id: ObjectId,
  name: string,            // trimmed
  mobileNumber: string,    // trimmed
  status: "approved" | "pending" | "closed",  // default: "pending"
  remarks: [
    {
      _id: ObjectId,       // auto-generated
      text: string,
      createdAt: Date      // auto-generated
    }
  ],
  adminId: ObjectId,       // reference to Admin
  createdAt: Date,         // auto-generated
  updatedAt: Date          // auto-generated
}
```

---

## Error Responses

### Common Error Format
```json
{
  "error": "Error message description"
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success (GET, PATCH, DELETE) |
| 201 | Created (POST) |
| 400 | Bad Request (missing/invalid data) |
| 401 | Unauthorized (not authenticated or wrong role) |
| 404 | Not Found (resource doesn't exist) |
| 500 | Internal Server Error |

---

## Security & Authorization

### Role-Based Access Control

| Endpoint | SuperAdmin | Admin |
|----------|------------|-------|
| `/api/superadmin/admins/*` | ✅ | ❌ |
| `/api/admin/clients/*` | ❌ | ✅ |
| `/api/auth/*` | ✅ | ✅ |

### Admin Login Requirements
1. Valid email and password
2. `isBlocked` must be `false`
3. `isSubscribed` must be `true`

### Password Security
- All passwords are hashed using bcrypt with 10 salt rounds
- Passwords are never returned in API responses
- Original passwords cannot be retrieved (only reset)

---

## Rate Limiting
Currently, no rate limiting is implemented. For production, consider implementing rate limiting to prevent abuse.

---

## CORS
CORS is handled by Next.js. By default, API routes are only accessible from the same origin.

---

## Content Type
All API endpoints expect and return:
```
Content-Type: application/json
```

---

## Environment Variables Required

```env
MONGODB_URI=<your_mongodb_connection_string>
NEXTAUTH_SECRET=<your_secret_key>
NEXTAUTH_URL=http://localhost:3000
```

---

## Testing the API

### Using cURL

**Login as SuperAdmin:**
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@skystar.co.in","password":"superadmin123@"}' \
  -c cookies.txt
```

**Get All Admins:**
```bash
curl -X GET http://localhost:3000/api/superadmin/admins \
  -b cookies.txt
```

**Create Admin:**
```bash
curl -X POST http://localhost:3000/api/superadmin/admins \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"name":"Test Admin","email":"test@example.com","password":"test123"}'
```

### Using Postman

1. **Import Environment:**
   - Base URL: `http://localhost:3000`

2. **Login First:**
   - POST `/api/auth/signin`
   - Save cookies automatically

3. **Test Other Endpoints:**
   - Cookies will be sent automatically with subsequent requests

---

## Pagination
Currently, pagination is not implemented. All endpoints return all matching records. For production with large datasets, consider implementing:
- Limit/offset pagination
- Cursor-based pagination
- Response size limits

---

## Filtering & Sorting

### Current Implementation
- Admins: Sorted by `createdAt` (descending)
- Clients: Sorted by `createdAt` (descending)

### Future Enhancements
Consider adding query parameters for:
- Filtering (e.g., `?status=pending`)
- Sorting (e.g., `?sort=name&order=asc`)
- Search (e.g., `?search=john`)

---

## Changelog

### Version 1.0.0 (January 2026)
- Initial API implementation
- SuperAdmin CRUD operations for admins
- Admin CRUD operations for clients
- Role-based authentication
- Remarks system for clients
- Subscription and blocking functionality

---

## Support

For API support, contact: support@skystar.co.in

---

**Last Updated:** January 17, 2026
**API Version:** 1.0.0
