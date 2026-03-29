# 🎓 New Glory Model College Portal

A comprehensive school management system with login, registration, and role-based dashboards for students, teachers, and principals.

## Features

### 🔐 Authentication & Registration
- **Login Page**: Secure login with email and password
- **Role-Based Registration**: Separate registration for students, teachers, and principals
- **Profile Pictures**: Upload and display profile pictures during registration
- **Subject Selection**: Students select enrolled subjects, teachers select subjects they teach
- **Session Management**: Persistent user sessions with localStorage

### 👨‍🎓 Student Features
- **Personal Dashboard**: View profile picture, enrolled subjects, results, and information
- **Subject Content**: Access materials, assignments, and notes posted by teachers
- **Results Viewer**: View examination results and grade summaries
- **School Information**: Access announcements, notices, and events
- **Class Management**: Organized by JSS 1-3 and SSS 1-3 classes

### 👨‍🏫 Teacher Features
- **Content Management Dashboard**: Upload materials for different subjects
- **Assignment Posting**: Create and share assignments with due dates
- **Results Management**: Upload student examination results
- **Information Sharing**: Post school announcements and important notices
- **Multi-Subject Support**: Manage multiple subjects simultaneously

### 👔 Principal Features
- **Comprehensive Dashboard**: Monitor all school activities with real-time statistics
- **Information Banner**: Scrolling banner displaying school announcements on all dashboards
- **Results Monitoring**: View all student results uploaded by teachers with filtering options
- **User Management**: Complete control over all users - view, restrict, unrestrict, and delete accounts
- **Information Management**: Post announcements that appear on teacher and student dashboards
- **Activity Monitoring**: Track all teacher and student activities in real-time
- **Administrative Control**: Full oversight of the entire school management system

## Project Structure

```
MY CODE/
├── index.html                    # Login page
├── role-selection.html           # Role selection page
├── student-dashboard.html        # Student dashboard with profile & subjects
├── teacher-dashboard.html        # Teacher dashboard with upload options
├── principal-dashboard.html      # Principal dashboard with monitoring & management
├── student-subject.html          # Subject content viewer for students
├── teacher-upload.html           # Content upload page for teachers
├── principal-results.html        # Principal results monitoring page
├── principal-information.html    # Principal information management page
├── principal-users.html          # Principal user management page
├── student-results.html          # Student results viewer
├── student-information.html      # School information viewer
├── student-register.html         # Student registration with profile pic & subjects
├── teacher-register.html         # Teacher registration with profile pic & subjects
├── principal-register.html       # Principal registration with profile picture
├── dashboard.html                # (Backup - integrated into role-specific pages)
├── register.html                 # (Backup - replaced by role-specific pages)
├── styles.css                    # (Backup - integrated into index.html)
├── script.js                     # (Backup - integrated into index.html)
├── server.js                     # Backend server (optional)
├── package.json                  # Dependencies
├── data/                         # Data storage (when using server)
│   ├── users.json
│   ├── students.json
│   ├── teachers.json
│   ├── principals.json
│   ├── classes.json
│   ├── assignments.json
│   └── grades.json
└── README.md                     # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Step 1: Install Dependencies
```bash
npm install
```

This will install:
- `express` - Web framework
- `body-parser` - Parse request bodies
- `cors` - Cross-origin requests support

### Step 2: Start the Backend Server
```bash
npm start
```

You should see:
```
╔═══════════════════════════════════════════════════════╗
║  🎓 NEW GLORY MODEL COLLEGE PORTAL - BACKEND SERVER  ║
╚═══════════════════════════════════════════════════════╝

Server is running on: http://localhost:3000
```

### Step 3: Open the Portal
Open your web browser and navigate to:
```
http://localhost:3000
```

## User Roles & Access

### 1. Student Account
- **Sample Credentials**: (Create during registration)
- **Access**: View courses, assignments, grades, timetable

### 2. Teacher Account
- **Sample Credentials**: (Create during registration)
- **Access**: Manage classes, create assignments, grade students

### 3. Principal Account
- **Sample Credentials**: (Create during registration)
- **Access**: Full administrative control, user management, reports

## Registration Process

### Step 1: Access Role Selection
1. Click "Create New Account" on the login page
2. This opens a dedicated role selection page (`role-selection.html`)

### Step 2: Choose Your Role
Select from three role options:
- **👨‍🎓 Student** - Academic access and course management
- **👨‍🏫 Teacher** - Teaching tools and student management
- **👔 Principal** - Administrative control and oversight

### Step 3: Complete Registration
Each role redirects to its dedicated registration page:

#### 👨‍🎓 **Student Registration** (`student-register.html`)
- Full Name, Email, Password
- Student ID, Enrollment Year, Class Name (JSS 1-3, SSS 1-3)
- **Profile Picture Upload** (optional)
- **Subject Selection** (multiple subjects can be selected)
- Student-specific benefits highlighted

#### 👨‍🏫 **Teacher Registration** (`teacher-register.html`)
- Full Name, Email, Password
- Employee ID, Subject Specialization, Qualification
- Experience level selection
- **Profile Picture Upload** (optional)
- **Subject Selection** (multiple subjects they teach)
- Teacher-specific benefits highlighted

#### 👔 **Principal Registration** (`principal-register.html`)
- Full Name, Email, Password
- Principal ID, School Section, Years of Experience
- Previous Institution, Administrative Specialization
- **Profile Picture Upload** (optional)
- Principal-specific benefits highlighted

### Step 4: Login & Dashboard Access
After successful registration, login to access your personalized dashboard with profile picture and role-specific features.

## Dashboard Features

### 👨‍🎓 Student Dashboard (`student-dashboard.html`)
- **Profile Display**: Shows uploaded profile picture and personal information
- **Subject Buttons**: Direct access to each enrolled subject
- **Results Button**: View examination results and grades
- **Information Button**: Access school announcements and notices
- **Automatic Redirect**: Login redirects directly to student dashboard

### 👨‍🏫 Teacher Dashboard (`teacher-dashboard.html`)
- **Profile Display**: Shows uploaded profile picture and teaching information
- **Subject Management**: Buttons for each subject they teach
- **Results Upload**: Upload student examination results
- **Information Upload**: Post school announcements and notices
- **Content Management**: Upload materials, assignments, and notes per subject

### 📚 Subject Content System
- **Student Subject Viewer** (`student-subject.html`): View teacher-posted materials, assignments, and notes
- **Teacher Upload System** (`teacher-upload.html`): Upload content categorized by subject, results, or information
- **File Attachments**: Support for PDFs, documents, images, and videos
- **Real-time Updates**: Content appears immediately for students after teacher upload

### 📊 Results & Information System
- **Student Results** (`student-results.html`): View personal examination results and grade summaries
- **Student Information** (`student-information.html`): Access school announcements, notices, and events
- **Teacher Upload Interface**: Dedicated forms for uploading results and information
- **Principal Results Monitoring** (`principal-results.html`): View all student results with filtering and deletion capabilities
- **Principal Information Management** (`principal-information.html`): Post and manage school-wide information with scrolling banner
- **Categorization**: Content organized by type (announcements, notices, events)

### 🏫 Principal Dashboard System (`principal-dashboard.html`)
- **Real-time Statistics**: Live counts of students, teachers, subjects, and activities
- **Information Banner**: Auto-scrolling banner displaying recent school announcements
- **Activity Feed**: Monitor recent uploads, assignments, and results from teachers
- **Management Actions**: Direct access to results monitoring, information management, and user control
- **User Restriction System**: Ability to restrict/unrestrict user accounts preventing login
- **Complete User Management** (`principal-users.html`): View all users with filtering, search, and administrative controls

## Usage Guide
- View all your courses in "My Courses"
- Track assignment deadlines
- Monitor your grades
- Check class schedule

### For Teachers
- Manage your classes
- Create and post assignments
- Enter student grades
- View class performance statistics

### For Principals
- Monitor all school activities from the comprehensive dashboard
- View real-time statistics and recent activities
- Access the scrolling information banner with school announcements
- Manage all student results uploaded by teachers
- Post school-wide information that appears on all dashboards
- Control user accounts - restrict, unrestrict, or delete any user
- Filter and search users by role, status, or personal information
- Oversee all teacher uploads and student activities

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/students` - Get all students
- `GET /api/teachers` - Get all teachers
- `GET /api/principals` - Get all principals
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user

### Academic
- `GET /api/classes` - Get all classes
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment
- `GET /api/grades` - Get all grades
- `POST /api/grades` - Submit grades

### Admin
- `GET /api/portfolio` - Get school portfolio

## Data Storage

All data is stored in JSON files in the `data/` directory:

- **users.json**: Contains all registered users with their profiles
- **students.json**: Student-specific information
- **teachers.json**: Teacher-specific information
- **principals.json**: Principal-specific information
- **classes.json**: Class information and details
- **assignments.json**: Assignment records
- **grades.json**: Student grade records

## Browser Compatibility

✅ Chrome, Firefox, Safari, Edge (Latest versions)
✅ Mobile-responsive design

## Security Notes

**⚠️ Development Only**: This system uses plain text passwords and local storage. For production:
- Implement proper password hashing (bcrypt)
- Use JWT tokens for authentication
- Store data in a real database (MongoDB, PostgreSQL)
- Implement HTTPS
- Add rate limiting and input validation

## Customization

### Change School Name
- Edit `index.html`, `register.html`, `dashboard.html` and change "New Glory Model College"

### Modify Colors
- Edit `:root` variables in `styles.css`
- Primary: `--primary-color: #1e3a8a`
- Secondary: `--secondary-color: #3b82f6`

### Add More Classes
- Edit `data/classes.json` to add new classes

## Troubleshooting

### Port Already in Use
If port 3000 is in use, modify the PORT variable in `server.js`

### CORS Errors
Make sure the backend server is running on http://localhost:3000

### Data Not Persisting
Verify the `data/` directory exists and has proper write permissions

## Future Enhancements

- 📧 Email notifications
- 📱 Mobile app
- 📊 Advanced analytics dashboard
- 🔔 Real-time notifications
- 💬 Messaging system
- 📁 File upload support
- 🎯 Progress tracking
- 🏆 Achievement badges

## Support

For issues or questions, please check:
1. The browser console for error messages
2. The server logs in terminal
3. Verify all dependencies are installed with `npm install`

## License

© 2024 New Glory Model College. All Rights Reserved.

---

**Happy Learning! 🎓**
