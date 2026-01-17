# Toast Notifications Guide - SkyStar CRM

## Overview
The entire project now uses **react-hot-toast** for beautiful, consistent toast notifications across all success and error messages.

---

## Installation

```bash
npm install react-hot-toast
```

Already installed in the project! ✅

---

## Configuration

### Global Setup (`app/layout.tsx`)

The Toaster component is configured globally with custom styling:

```typescript
<Toaster 
  position="top-right"
  toastOptions={{
    duration: 4000,
    style: {
      background: '#fff',
      color: '#363636',
      padding: '16px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
    success: {
      duration: 3000,
      iconTheme: {
        primary: '#10b981',  // Green
        secondary: '#fff',
      },
    },
    error: {
      duration: 4000,
      iconTheme: {
        primary: '#ef4444',  // Red
        secondary: '#fff',
      },
    },
  }}
/>
```

**Features:**
- Position: Top-right corner
- Custom styling with rounded corners and shadows
- Success toasts: 3 seconds (green icon)
- Error toasts: 4 seconds (red icon)
- Loading toasts: Until dismissed programmatically

---

## Toast Notifications by Page

### 1. **Login Page** (`app/login/page.tsx`)

#### Success Toasts:
```typescript
toast.success("Login successful! Redirecting...")
```
- **Trigger:** Successful login
- **Duration:** 3 seconds
- **Action:** Redirects to dashboard after 1 second

#### Error Toasts:
```typescript
toast.error(result.error)  // Dynamic error message
toast.error("An error occurred. Please try again.")
```
- **Triggers:**
  - Invalid credentials
  - Account blocked
  - Subscription inactive
  - Network error

**Possible Error Messages:**
- ❌ "Invalid email or password"
- ❌ "Your account has been blocked"
- ❌ "Your subscription is not active"
- ❌ "An error occurred. Please try again."

---

### 2. **SuperAdmin Dashboard** (`app/superadmin/dashboard/page.tsx`)

#### Create Admin

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Creating admin...")
```

**Success Toast:**
```typescript
toast.success("Admin created successfully!", { id: loadingToast })
```
- **Trigger:** Admin account created successfully
- **Action:** Modal closes, form resets, admins list refreshes

**Error Toast:**
```typescript
toast.error(data.error || "Failed to create admin", { id: loadingToast })
```
- **Triggers:**
  - Missing required fields
  - Email already exists
  - Network error

**Possible Error Messages:**
- ❌ "Email already exists"
- ❌ "Missing required fields"
- ❌ "Failed to create admin"

---

#### Toggle Subscription

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Updating subscription...")
```

**Success Toast:**
```typescript
toast.success(`Subscription ${!currentStatus ? "activated" : "deactivated"}`, { id: loadingToast })
```
- **Messages:**
  - ✅ "Subscription activated"
  - ✅ "Subscription deactivated"

**Error Toast:**
```typescript
toast.error("Failed to update subscription", { id: loadingToast })
```

---

#### Block/Unblock Admin

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Updating status...")
```

**Success Toast:**
```typescript
toast.success(`Admin ${!currentStatus ? "blocked" : "unblocked"} successfully`, { id: loadingToast })
```
- **Messages:**
  - ✅ "Admin blocked successfully"
  - ✅ "Admin unblocked successfully"

**Error Toast:**
```typescript
toast.error("Failed to update status", { id: loadingToast })
```

---

#### Delete Admin

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Deleting admin...")
```

**Success Toast:**
```typescript
toast.success("Admin deleted successfully", { id: loadingToast })
```

**Error Toast:**
```typescript
toast.error("Failed to delete admin", { id: loadingToast })
```

---

### 3. **Admin Dashboard** (`app/admin/dashboard/page.tsx`)

#### Create Client

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Creating client...")
```

**Success Toast:**
```typescript
toast.success("Client created successfully!", { id: loadingToast })
```
- **Trigger:** Client created successfully
- **Action:** Modal closes, form resets, clients list refreshes

**Error Toast:**
```typescript
toast.error(data.error || "Failed to create client", { id: loadingToast })
```

**Possible Error Messages:**
- ❌ "Missing required fields"
- ❌ "Failed to create client"

---

#### Update Client

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Updating client...")
```

**Success Toast:**
```typescript
toast.success("Client updated successfully!", { id: loadingToast })
```
- **Trigger:** Client details updated successfully
- **Action:** Modal closes, form resets, clients list refreshes

**Error Toast:**
```typescript
toast.error("Failed to update client", { id: loadingToast })
```

**Possible Error Messages:**
- ❌ "Client not found"
- ❌ "Failed to update client"

---

#### Delete Client

**Loading Toast:**
```typescript
const loadingToast = toast.loading("Deleting client...")
```

**Success Toast:**
```typescript
toast.success("Client deleted successfully", { id: loadingToast })
```
- **Trigger:** Client deleted after confirmation
- **Action:** Clients list refreshes

**Error Toast:**
```typescript
toast.error("Failed to delete client", { id: loadingToast })
```

**Possible Error Messages:**
- ❌ "Client not found"
- ❌ "Failed to delete client"

---

## Toast Types Used

### 1. **Success Toast** ✅
```typescript
toast.success("Success message")
```
- **Icon:** Green checkmark
- **Duration:** 3 seconds
- **Use:** Successful operations

### 2. **Error Toast** ❌
```typescript
toast.error("Error message")
```
- **Icon:** Red X
- **Duration:** 4 seconds
- **Use:** Failed operations, validation errors

### 3. **Loading Toast** ⏳
```typescript
const loadingToast = toast.loading("Loading message...")
```
- **Icon:** Spinning loader
- **Duration:** Until updated or dismissed
- **Use:** During async operations

### 4. **Update Loading Toast** 🔄
```typescript
toast.success("Success!", { id: loadingToast })
toast.error("Error!", { id: loadingToast })
```
- Transforms loading toast into success/error
- Prevents multiple toasts stacking

---

## Complete List of All Toast Messages

### ✅ Success Messages (Green)

| Message | Trigger | Page |
|---------|---------|------|
| "Login successful! Redirecting..." | Successful login | Login |
| "Admin created successfully!" | Admin account created | SuperAdmin |
| "Subscription activated" | Subscription enabled | SuperAdmin |
| "Subscription deactivated" | Subscription disabled | SuperAdmin |
| "Admin blocked successfully" | Admin account blocked | SuperAdmin |
| "Admin unblocked successfully" | Admin account unblocked | SuperAdmin |
| "Admin deleted successfully" | Admin deleted | SuperAdmin |
| "Client created successfully!" | Client created | Admin |
| "Client updated successfully!" | Client updated | Admin |
| "Client deleted successfully" | Client deleted | Admin |

---

### ❌ Error Messages (Red)

| Message | Trigger | Page |
|---------|---------|------|
| "Invalid email or password" | Wrong credentials | Login |
| "Your account has been blocked" | Blocked admin trying to login | Login |
| "Your subscription is not active" | Inactive subscription | Login |
| "An error occurred. Please try again." | Network/unknown error | Login |
| "Email already exists" | Duplicate email | SuperAdmin |
| "Missing required fields" | Form validation failed | SuperAdmin/Admin |
| "Failed to create admin" | Admin creation failed | SuperAdmin |
| "Failed to update subscription" | Subscription update failed | SuperAdmin |
| "Failed to update status" | Block/unblock failed | SuperAdmin |
| "Failed to delete admin" | Admin deletion failed | SuperAdmin |
| "Failed to create client" | Client creation failed | Admin |
| "Failed to update client" | Client update failed | Admin |
| "Client not found" | Client doesn't exist | Admin |
| "Failed to delete client" | Client deletion failed | Admin |

---

### ⏳ Loading Messages (Blue)

| Message | Trigger |
|---------|---------|
| "Creating admin..." | Creating admin account |
| "Updating subscription..." | Toggling subscription |
| "Updating status..." | Blocking/unblocking admin |
| "Deleting admin..." | Deleting admin |
| "Creating client..." | Creating client |
| "Updating client..." | Updating client |
| "Deleting client..." | Deleting client |

---

## Usage Pattern

### Standard Pattern for API Calls:

```typescript
const handleOperation = async () => {
  // 1. Show loading toast
  const loadingToast = toast.loading("Operation in progress...");
  
  try {
    const res = await fetch("/api/endpoint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (res.ok) {
      // 2. Success - replace loading with success
      toast.success("Operation successful!", { id: loadingToast });
      // Additional actions...
    } else {
      // 3. Error - replace loading with error
      toast.error(result.error || "Operation failed", { id: loadingToast });
    }
  } catch (error) {
    // 4. Network error - replace loading with error
    toast.error("Network error occurred", { id: loadingToast });
  }
};
```

---

## Benefits

### ✅ **User Experience:**
- Clear visual feedback for all actions
- No need to look for error messages in forms
- Professional appearance
- Consistent across entire application

### ✅ **Developer Experience:**
- Easy to implement: `toast.success("message")`
- Automatic dismiss after timeout
- Loading states handled gracefully
- No need for state management for errors

### ✅ **Accessibility:**
- ARIA labels included
- Keyboard accessible
- Screen reader friendly

---

## Customization

### Custom Duration:
```typescript
toast.success("Message", { duration: 5000 })  // 5 seconds
```

### Custom Styling:
```typescript
toast.success("Message", {
  style: {
    background: '#333',
    color: '#fff',
  },
})
```

### Custom Icon:
```typescript
toast.success("Message", {
  icon: '🎉',
})
```

### Dismiss Programmatically:
```typescript
const toastId = toast.loading("Loading...");
// Later...
toast.dismiss(toastId);
```

---

## Migration Summary

### **Before:**
```typescript
// Using alerts
alert("Admin created successfully!");
alert(data.error || "Failed to create admin");

// Using inline error state
const [error, setError] = useState("");
{error && <div className="text-red-500">{error}</div>}
```

### **After:**
```typescript
// Using react-hot-toast
toast.success("Admin created successfully!");
toast.error(data.error || "Failed to create admin");

// No state needed!
```

---

## Testing Toast Notifications

### **Login Page:**
1. Test with wrong credentials → Error toast
2. Test with blocked account → Error toast
3. Test with inactive subscription → Error toast
4. Test successful login → Success toast + redirect

### **SuperAdmin Dashboard:**
1. Create admin → Loading → Success/Error
2. Toggle subscription → Loading → Success
3. Block/unblock admin → Loading → Success
4. Delete admin → Loading → Success

### **Admin Dashboard:**
1. Create client → Loading → Success/Error
2. Update client → Loading → Success/Error
3. Delete client → Loading → Success

---

## Files Modified

1. ✅ `app/layout.tsx` - Added Toaster component
2. ✅ `app/login/page.tsx` - Replaced error state with toasts
3. ✅ `app/superadmin/dashboard/page.tsx` - Added toasts for all operations
4. ✅ `app/admin/dashboard/page.tsx` - Added toasts for all operations
5. ✅ `package.json` - Added react-hot-toast dependency

---

## Best Practices

### ✅ Do:
- Use loading toasts for async operations
- Replace loading toasts with success/error
- Provide clear, actionable messages
- Keep messages concise

### ❌ Don't:
- Show multiple toasts at once
- Use long messages
- Forget to dismiss loading toasts
- Use toasts for critical confirmations (use modals)

---

## Future Enhancements

Consider adding:
- Custom toast sounds
- Toast history/log
- Undo actions from toasts
- Toast position based on screen size
- Different colors for different actions

---

**Last Updated:** January 17, 2026  
**Toast Library:** react-hot-toast v2.x

---

## Summary

🎉 **All success, error, and loading messages across the entire SkyStar CRM project now use beautiful, consistent react-hot-toast notifications!**

No more:
- ❌ Browser alerts
- ❌ Inline error divs
- ❌ Inconsistent messaging

Now with:
- ✅ Professional toast notifications
- ✅ Loading states
- ✅ Consistent UX
- ✅ Better user feedback
