// ============ CURRENT ROLE SELECTION ============
let currentRole = '';

// ============ LOGIN PAGE ============
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const regForm = document.getElementById('regForm');
    if (regForm) {
        regForm.addEventListener('submit', handleRegistration);
    }

    // Check if user is already logged in
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser && window.location.pathname.includes('index.html')) {
        window.location.href = 'dashboard.html';
    }

    // Load dashboard if on dashboard page
    if (window.location.pathname.includes('dashboard.html')) {
        loadDashboard();
    }
});

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Get users from local storage or fetch from backend
    fetch('http://localhost:3000/api/users')
        .then(res => res.json())
        .then(users => {
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                alert('Login successful!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password!');
            }
        })
        .catch(err => {
            console.log('Using local storage fallback');
            const usersJSON = localStorage.getItem('users') || '[]';
            const users = JSON.parse(usersJSON);
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                alert('Login successful!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password!');
            }
        });
}

function goToRegister() {
    window.location.href = 'register.html';
}

function goToLogin() {
    window.location.href = 'index.html';
}

// ============ REGISTRATION PAGE ============
function selectRole(role) {
    currentRole = role;
    document.getElementById('registrationForm').style.display = 'flex';
    
    // Add role-specific fields
    const roleSpecificFields = document.getElementById('roleSpecificFields');
    roleSpecificFields.innerHTML = '';

    if (role === 'student') {
        roleSpecificFields.innerHTML = `
            <div class="form-group">
                <label for="studentID">Student ID</label>
                <input type="text" id="studentID" placeholder="Enter your student ID" required>
            </div>
            <div class="form-group">
                <label for="enrollmentYear">Enrollment Year</label>
                <input type="number" id="enrollmentYear" placeholder="2024" required>
            </div>
            <div class="form-group">
                <label for="className">Class Name</label>
                <input type="text" id="className" placeholder="e.g., Class 10-A" required>
            </div>
        `;
    } else if (role === 'teacher') {
        roleSpecificFields.innerHTML = `
            <div class="form-group">
                <label for="employeeID">Employee ID</label>
                <input type="text" id="employeeID" placeholder="Enter your employee ID" required>
            </div>
            <div class="form-group">
                <label for="subject">Subject Specialization</label>
                <input type="text" id="subject" placeholder="e.g., Mathematics" required>
            </div>
            <div class="form-group">
                <label for="qualification">Qualification</label>
                <input type="text" id="qualification" placeholder="e.g., B.Sc, M.A" required>
            </div>
        `;
    } else if (role === 'principal') {
        roleSpecificFields.innerHTML = `
            <div class="form-group">
                <label for="principalID">Principal ID</label>
                <input type="text" id="principalID" placeholder="Enter your ID" required>
            </div>
            <div class="form-group">
                <label for="yearsExperience">Years of Experience</label>
                <input type="number" id="yearsExperience" placeholder="Years" required>
            </div>
            <div class="form-group">
                <label for="schoolSection">School Section</label>
                <input type="text" id="schoolSection" placeholder="e.g., Senior, Junior" required>
            </div>
        `;
    }

    // Scroll to form
    document.getElementById('registrationForm').scrollIntoView({ behavior: 'smooth' });
}

function backToRoleSelection() {
    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('regForm').reset();
    currentRole = '';
}

function handleRegistration(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    // Get role-specific data
    const userData = {
        id: Date.now(),
        fullName,
        email,
        password,
        role: currentRole,
        registeredDate: new Date().toLocaleDateString()
    };

    if (currentRole === 'student') {
        userData.studentID = document.getElementById('studentID').value;
        userData.enrollmentYear = document.getElementById('enrollmentYear').value;
        userData.className = document.getElementById('className').value;
    } else if (currentRole === 'teacher') {
        userData.employeeID = document.getElementById('employeeID').value;
        userData.subject = document.getElementById('subject').value;
        userData.qualification = document.getElementById('qualification').value;
    } else if (currentRole === 'principal') {
        userData.principalID = document.getElementById('principalID').value;
        userData.yearsExperience = document.getElementById('yearsExperience').value;
        userData.schoolSection = document.getElementById('schoolSection').value;
    }

    // Register via backend
    fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(res => res.json())
    .then(data => {
        alert('Registration successful! Please login with your credentials.');
        window.location.href = 'index.html';
    })
    .catch(err => {
        console.log('Using local storage fallback');
        // Fallback: Save to local storage
        let users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        
        alert('Registration successful! Please login with your credentials.');
        window.location.href = 'index.html';
    });
}

// ============ DASHBOARD ============
function loadDashboard() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    
    if (!loggedInUser) {
        window.location.href = 'index.html';
        return;
    }

    const user = JSON.parse(loggedInUser);
    
    // Display user info
    document.getElementById('userName').textContent = user.fullName || 'User';
    document.getElementById('userRole').textContent = `(${user.role.charAt(0).toUpperCase() + user.role.slice(1)})`;

    // Load role-specific dashboard
    if (user.role === 'student') {
        loadStudentDashboard(user);
    } else if (user.role === 'teacher') {
        loadTeacherDashboard(user);
    } else if (user.role === 'principal') {
        loadPrincipalDashboard(user);
    }
}

function loadStudentDashboard(user) {
    document.getElementById('studentDashboard').style.display = 'block';
    document.getElementById('teacherDashboard').style.display = 'none';
    document.getElementById('principalDashboard').style.display = 'none';

    // Populate navigation
    const navItems = document.getElementById('navItems');
    navItems.innerHTML = `
        <li><a href="#" onclick="scrollToSection('courses')">📚 My Courses</a></li>
        <li><a href="#" onclick="scrollToSection('assignments')">📋 Assignments</a></li>
        <li><a href="#" onclick="scrollToSection('grades')">📊 Grades</a></li>
        <li><a href="#" onclick="scrollToSection('timetable')">📅 Timetable</a></li>
    `;

    // Sample data
    const courses = ['Mathematics', 'Physics', 'Chemistry', 'English', 'History'];
    const assignments = ['Math Assignment 1 - Due: 2024-04-15', 'Physics Lab Report - Due: 2024-04-20'];
    const grades = ['Mathematics: A', 'Physics: B+', 'Chemistry: A-'];
    const timetable = ['Mon 9:00 - Mathematics', 'Tue 10:00 - Physics', 'Wed 11:00 - Chemistry'];

    document.getElementById('coursesList').innerHTML = courses.map(c => `<li>✓ ${c}</li>`).join('');
    document.getElementById('assignmentsList').innerHTML = assignments.map(a => `<li>📌 ${a}</li>`).join('');
    document.getElementById('gradesList').innerHTML = grades.map(g => `<li>⭐ ${g}</li>`).join('');
    document.getElementById('timetableList').innerHTML = timetable.map(t => `<li>🕐 ${t}</li>`).join('');
}

function loadTeacherDashboard(user) {
    document.getElementById('studentDashboard').style.display = 'none';
    document.getElementById('teacherDashboard').style.display = 'block';
    document.getElementById('principalDashboard').style.display = 'none';

    // Populate navigation
    const navItems = document.getElementById('navItems');
    navItems.innerHTML = `
        <li><a href="#" onclick="scrollToSection('classes')">👥 My Classes</a></li>
        <li><button onclick="showAssignmentForm()">📝 Create Assignment</button></li>
        <li><button onclick="showGradeForm()">⭐ Enter Grades</button></li>
        <li><a href="#" onclick="scrollToSection('stats')">📊 Statistics</a></li>
    `;

    // Sample data
    const classes = ['Class 9-A (30 students)', 'Class 10-B (28 students)', 'Class 11-A (25 students)'];
    const stats = ['Average Score: 78%', 'Pass Rate: 95%', 'Excellent Students: 15'];

    document.getElementById('teacherClassesList').innerHTML = classes.map(c => `<li>👥 ${c}</li>`).join('');
    document.getElementById('statsMarks').innerHTML = stats.map(s => `<li>📊 ${s}</li>`).join('');
}

function loadPrincipalDashboard(user) {
    document.getElementById('studentDashboard').style.display = 'none';
    document.getElementById('teacherDashboard').style.display = 'none';
    document.getElementById('principalDashboard').style.display = 'block';

    // Populate navigation
    const navItems = document.getElementById('navItems');
    navItems.innerHTML = `
        <li><button onclick="showUserManagement()">👥 Manage Users</button></li>
        <li><button onclick="showClassManagement()">📚 Manage Classes</button></li>
        <li><a href="#" onclick="scrollToSection('stats')">📊 Statistics</a></li>
        <li><button onclick="generateReport()">📋 Generate Report</button></li>
    `;

    // Sample statistics
    document.getElementById('totalUsers').textContent = '150';
    document.getElementById('totalClasses').textContent = '12';
    document.getElementById('statsStudents').textContent = '450';
    document.getElementById('statsTeachers').textContent = '35';
}

function logout() {
    localStorage.removeItem('loggedInUser');
    alert('You have been logged out');
    window.location.href = 'index.html';
}

// Helper functions
function scrollToSection(section) {
    console.log('Scrolling to ' + section);
}

function showAssignmentForm() {
    alert('Assignment form would open here\n\nTeachers can create assignments with title, description, due date, and attachments');
}

function showGradeForm() {
    alert('Grade entry form would open here\n\nEnter marks for each student in the class');
}

function showUserManagement() {
    alert('User Management Panel\n\nView, edit, and manage all users (students, teachers, principals)');
}

function showClassManagement() {
    alert('Class Management Panel\n\nCreate, edit, and manage classes and enrollments');
}

function generateReport() {
    alert('Report generated!\n\nIncludes:\n- Student performance statistics\n- Teacher performance metrics\n- Class-wise analysis\n- School-wide analytics');
}
