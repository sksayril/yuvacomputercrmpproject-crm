# Admin Login Guide - SkyStar CRM

## Complete Workflow

### **Step 1: SuperAdmin Creates Admin Account**

1. **Login as SuperAdmin:**
   - Go to: `http://localhost:3000/login`
   - Credentials:
     ```
     Email: superadmin@skystar.co.in
     Password: superadmin123@
     ```

2. **Create Admin Account:**
   - After login, you'll be at: `http://localhost:3000/superadmin/dashboard`
   - Click the blue **"+ Add New Admin"** button
   - Fill in the form:
     - **Name:** John Doe
     - **Email:** john@example.com
     - **Password:** admin123
     - **Active Subscription:** ✓ (must be checked)
   - Click **"Create Admin"**
   - The admin account is now created!

3. **Logout SuperAdmin:**
   - Click the red **"Logout"** button in the top right corner

---

### **Step 2: Admin Login**

1. **Go to Login Page:**
   - URL: `http://localhost:3000/login`

2. **Enter Admin Credentials:**
   ```
   Email: john@example.com
   Password: admin123
   ```

3. **Click "Sign In"**

4. **Automatic Redirect:**
   - System checks your role
   - Since role = "admin", you're redirected to:
   - **`http://localhost:3000/admin/dashboard`** ✅

---

### **Step 3: Admin Dashboard Features**

Once logged in as admin, you can:

✅ **View Client Statistics:**
- Total Clients
- Approved Clients
- Pending Clients
- Closed Clients

✅ **Manage Clients:**
- Add new clients
- Edit client information
- Update client status (Approved/Pending/Closed)
- Add multiple remarks to clients
- Delete clients

✅ **Filter Clients:**
- View All clients
- Filter by Approved
- Filter by Pending
- Filter by Closed

---

## Login System Logic

### **Authentication Flow:**

```javascript
// When user logs in at /login
1. Submit email + password
2. System checks SuperAdmin table first
3. If not found, checks Admin table
4. If Admin found:
   ├─ Check if isBlocked === false ✓
   ├─ Check if isSubscribed === true ✓
   └─ Verify password with bcrypt ✓
5. If all checks pass:
   └─ Create session with role: "admin"
6. Redirect based on role:
   ├─ If role === "superadmin" → /superadmin/dashboard
   └─ If role === "admin" → /admin/dashboard
```

---

## Route Protection

All routes are protected by NextAuth middleware:

| URL | Access |
|-----|--------|
| `/login` | Public (everyone) |
| `/superadmin/dashboard` | SuperAdmin only |
| `/admin/dashboard` | Admin only |
| `/` | Redirects to appropriate dashboard |

**If not logged in:**
- Accessing `/admin/dashboard` → Redirects to `/login`
- Accessing `/superadmin/dashboard` → Redirects to `/login`

**If logged in as Admin:**
- Cannot access `/superadmin/dashboard`
- Can only access `/admin/dashboard`

**If logged in as SuperAdmin:**
- Cannot access `/admin/dashboard`
- Can only access `/superadmin/dashboard`

---

## Admin Account Requirements

For an admin to successfully login:

✅ **Must Have:**
1. Valid email address (created by SuperAdmin)
2. Correct password (set by SuperAdmin)
3. `isSubscribed: true` (Active subscription)
4. `isBlocked: false` (Not blocked)

❌ **Cannot Login If:**
1. Wrong email or password
2. Account is blocked by SuperAdmin
3. Subscription is inactive

---

## Error Messages

| Error Message | Reason | Solution |
|---------------|--------|----------|
| "Invalid email or password" | Wrong credentials | Check email/password |
| "Your account has been blocked" | SuperAdmin blocked the account | Ask SuperAdmin to unblock |
| "Your subscription is not active" | Subscription disabled | Ask SuperAdmin to activate |

---

## Testing the Complete Flow

### **Quick Test:**

```bash
# 1. Start development server
npm run dev

# 2. Create SuperAdmin account (if not exists)
npm run seed
```

### **In Browser:**

1. **Open:** `http://localhost:3000`
   - Should redirect to `/login`

2. **Login as SuperAdmin:**
   - Email: `superadmin@skystar.co.in`
   - Password: `superadmin123@`
   - Click "Sign In"
   - Should redirect to `/superadmin/dashboard`

3. **Create Test Admin:**
   - Click "+ Add New Admin"
   - Name: `Test Admin`
   - Email: `test@admin.com`
   - Password: `test123`
   - Active Subscription: ✓
   - Click "Create Admin"

4. **Logout SuperAdmin:**
   - Click "Logout" button

5. **Login as Admin:**
   - Should be at `/login` page
   - Email: `test@admin.com`
   - Password: `test123`
   - Click "Sign In"
   - Should redirect to `/admin/dashboard` ✅

6. **Verify Admin Dashboard:**
   - Should see: "Admin Dashboard" title
   - Should see: 4 statistics cards
   - Should see: Filter buttons (All, Approved, Pending, Closed)
   - Should see: "+ Add New Client" button
   - Should see: Your name and email in header
   - Should see: "Logout" button

---

## URLs Reference

| Purpose | URL |
|---------|-----|
| Login Page | `http://localhost:3000/login` |
| Home (Auto-redirect) | `http://localhost:3000/` |
| SuperAdmin Dashboard | `http://localhost:3000/superadmin/dashboard` |
| **Admin Dashboard** | **`http://localhost:3000/admin/dashboard`** |

---

## Database Structure

### **Admin Account in Database:**

```javascript
{
  _id: ObjectId("..."),
  email: "john@example.com",
  password: "$2a$10$hashed_password...",  // Encrypted
  name: "John Doe",
  role: "admin",
  isSubscribed: true,    // Must be true to login
  isBlocked: false,       // Must be false to login
  createdBy: ObjectId("superadmin_id"),
  createdAt: "2026-01-17T...",
  updatedAt: "2026-01-17T..."
}
```

---

## SuperAdmin Control Panel

SuperAdmin can manage admins:

1. **Toggle Subscription:**
   - Click the subscription badge to toggle Active/Inactive
   - When Inactive, admin cannot login

2. **Block/Unblock:**
   - Click the status badge to toggle Active/Blocked
   - When Blocked, admin cannot login

3. **View Credentials:**
   - Click the eye icon to view admin's email
   - Password is hashed and cannot be retrieved

4. **Delete Admin:**
   - Click the trash icon to permanently delete
   - Admin's clients remain in database

---

## Client Management (Admin Features)

Once logged in as admin at `/admin/dashboard`:

### **Add Client:**
1. Click "+ Add New Client"
2. Fill in:
   - Client Name
   - Mobile Number
   - Status (Approved/Pending/Closed)
   - Initial Remark (optional)
3. Click "Add Client"

### **Edit Client:**
1. Click edit icon on any client
2. Update:
   - Name
   - Mobile Number
   - Status
   - Add new remark
3. View all previous remarks
4. Click "Update Client"

### **Delete Client:**
1. Click trash icon
2. Confirm deletion
3. Client is permanently removed

### **Filter Clients:**
- Click "All" to see all clients
- Click "Approved" to see approved only
- Click "Pending" to see pending only
- Click "Closed" to see closed only

---

## Security Features

✅ **Password Security:**
- All passwords are hashed with bcrypt
- Original passwords cannot be retrieved
- 10 salt rounds for strong encryption

✅ **Session Management:**
- JWT-based authentication
- Secure session cookies
- Auto-expire on logout

✅ **Role-Based Access:**
- Middleware protects all dashboard routes
- API routes check user role
- Admins can only access their own clients

✅ **Data Isolation:**
- Admins can only see/edit their own clients
- Cannot access other admins' clients
- SuperAdmin sees all admins but not clients

---

## Troubleshooting

### **Problem: Admin cannot login**

**Solution:**
1. Check if SuperAdmin created the admin account
2. Verify subscription is active (green badge in SuperAdmin dashboard)
3. Verify account is not blocked (green "Active" badge)
4. Confirm email and password are correct

### **Problem: Redirected to login after entering credentials**

**Solution:**
1. Check browser console for errors
2. Verify MongoDB connection is working
3. Check `.env` file has correct `NEXTAUTH_SECRET`
4. Clear browser cookies and try again

### **Problem: "Unauthorized" error**

**Solution:**
1. Session may have expired - login again
2. Clear cookies and cache
3. Check if admin account still exists (not deleted by SuperAdmin)

---

## Summary

🎯 **The Complete Flow:**

1. **SuperAdmin** logs in → Creates **Admin** account
2. **Admin** logs in with their credentials
3. **Admin** is automatically redirected to `/admin/dashboard`
4. **Admin** manages their clients (CRUD operations)
5. **SuperAdmin** controls admin access (subscription/blocking)

✅ **Everything is properly configured and working!**

The admin login system is fully functional. Any admin created by the SuperAdmin can login and will be automatically directed to `http://localhost:3000/admin/dashboard`.

---

**Last Updated:** January 17, 2026
