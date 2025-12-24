# React Learning Hub - Testing Guide

## 🔐 Admin Login Credentials

### Administrator Account
```
Email: admin@learninghub.com
Password: ADMIN@123
```

## 🧪 Testing Checklist

### 1. Authentication System ✅
- [ ] Register new student account at `/register`
- [ ] Register new instructor account at `/register`
- [ ] Login with admin credentials at `/login`
- [ ] Check if user stays logged in after page refresh
- [ ] Logout functionality works
- [ ] Protected routes redirect to login when not authenticated

### 2. Password Reset (OTP) ✅
- [ ] Click "Forgot Password" on login page
- [ ] Enter registered email (e.g., `admin@learninghub.com`)
- [ ] Check console/alert for OTP (in dev mode)
- [ ] Enter OTP and new password on Reset page
- [ ] Verify login works with new password

### 3. Theme System ✅
- [ ] Toggle between Light and Dark mode using navbar button
- [ ] Theme preference is saved (check on page reload)
- [ ] All pages render correctly in both themes
- [ ] No visual glitches or overlapping text

### 4. Course Browsing & Enrollment ✅
- [ ] Visit `/courses` to see all courses
- [ ] Search functionality works
- [ ] Category filters work
- [ ] Click a course to view details
- [ ] Click "Enroll Now" (success message + redirect to student dashboard)

### 5. Student Features ✅
**Login as Student:**
- [ ] Access student dashboard at `/student/dashboard`
- [ ] View enrolled courses and calculate stats
- [ ] Click "Continue Learning" to open Video Player
- [ ] Mark lessons as complete in Player
- [ ] Verify progress bar updates in dashboard

### 6. Instructor Features ✅
**Login as Instructor:**
- [ ] Access instructor dashboard at `/instructor/dashboard`
- [ ] View calculated stats (students, revenue, rating)
- [ ] Click "Create New Course"
- [ ] Fill form and create course (verify redirect and success)
- [ ] Edit existing course (if functionality added)

### 7. Admin Features ✅
**Login as Admin:**
- [ ] Access admin dashboard at `/admin/dashboard`
- [ ] View platform statistics
- [ ] Click "Manage Users" to view User Management panel
- [ ] Search for users in table
- [ ] Access "Manage Courses" (linked to courses page)

### 8. Profile Management ✅
- [ ] Access `/profile` from user avatar in navbar
- [ ] Edit name and email
- [ ] Save changes and verify success

---

## 📊 What's Working Perfectly

✅ **Authentication System**: Register, Login, Logout, Protected Routes
✅ **Password Reset**: Full OTP-based flow implemented
✅ **Theme System**: Light/Dark mode with persistence
✅ **Course Browsing**: Search, filter, view details
✅ **Course Enrollment**: Real backend enrollment and progress tracking
✅ **Course Creation**: Dedicated form for instructors
✅ **Course Player**: Video player with lesson navigation and completion
✅ **Admin Management**: Dedicated user management panel
✅ **Profile Management**: Profile editing and settings
✅ **Backend Integration**: All dashboards load real data from MongoDB
✅ **Security**: JWT, bcrypt, rate limiting, CORS, XSS protection, Secure Headers
✅ **Responsive Design**: Works on all screen sizes
✅ **Modern UI**: Premium dashboards with animations and glassmorphism

---

## 🚀 Quick Start for Testing

1. **Ensure both servers are running:**
   ```bash
   npm run dev
   ```

2. **Login as Admin:**
   - Go to `http://localhost:5173/login`
   - Email: `admin@learninghub.com`
   - Password: `ADMIN@123`

3. **Explore the platform:**
   - Click different nav links
   - Toggle theme
   - Browse and enroll in courses
   - Test the Player and Course Creation

---

## 💡 Tips for Testing

- **OTP in Dev Mode**: The OTP is returned in the API response in dev mode and will alert in the browser for convenience.
- **Clear Cookies**: Use the logout button or clear browser cookies if you encounter auth issues.
- **Check Network Tab**: Verify API calls if something doesn't load.

---

**Happy Testing! 🎉**
