const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Data files path
const dataDir = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// File paths
const usersFile = path.join(dataDir, 'users.json');
const studentsFile = path.join(dataDir, 'students.json');
const teachersFile = path.join(dataDir, 'teachers.json');
const principalsFile = path.join(dataDir, 'principals.json');
const classesFile = path.join(dataDir, 'classes.json');
const assignmentsFile = path.join(dataDir, 'assignments.json');
const gradesFile = path.join(dataDir, 'grades.json');

// Initialize data files if they don't exist
function initializeDataFiles() {
    const files = {
        [usersFile]: '[]',
        [studentsFile]: '[]',
        [teachersFile]: '[]',
        [principalsFile]: '[]',
        [classesFile]: '[{"id": 1, "name": "Class 9-A", "teacher": "Mr. John", "students": 30, "year": 2024}]',
        [assignmentsFile]: '[]',
        [gradesFile]: '[]'
    };

    for (const [file, defaultContent] of Object.entries(files)) {
        if (!fs.existsSync(file)) {
            fs.writeFileSync(file, defaultContent);
        }
    }
}

// Helper function to read JSON file
function readJSONFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, '[]');
        }
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data || '[]');
    } catch (err) {
        console.error(`Error reading file ${filePath}:`, err);
        return [];
    }
}

// Helper function to write JSON file
function writeJSONFile(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    } catch (err) {
        console.error(`Error writing file ${filePath}:`, err);
    }
}

// ============ ROUTES ============

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Get all users
app.get('/api/users', (req, res) => {
    const users = readJSONFile(usersFile);
    res.json(users);
});

// Register new user
app.post('/api/register', (req, res) => {
    try {
        const newUser = req.body;
        newUser.id = Date.now();
        newUser.registeredDate = new Date().toLocaleDateString();

        let users = readJSONFile(usersFile);

        // Check if email already exists
        if (users.find(u => u.email === newUser.email)) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        users.push(newUser);
        writeJSONFile(usersFile, users);

        // Store in specific role file
        if (newUser.role === 'student') {
            let students = readJSONFile(studentsFile);
            students.push(newUser);
            writeJSONFile(studentsFile, students);
        } else if (newUser.role === 'teacher') {
            let teachers = readJSONFile(teachersFile);
            teachers.push(newUser);
            writeJSONFile(teachersFile, teachers);
        } else if (newUser.role === 'principal') {
            let principals = readJSONFile(principalsFile);
            principals.push(newUser);
            writeJSONFile(principalsFile, principals);
        }

        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ message: 'Error registering user' });
    }
});

// Login (verification)
app.post('/api/login', (req, res) => {
    try {
        const { email, password } = req.body;
        const users = readJSONFile(usersFile);

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            res.json({ message: 'Login successful', user });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Error during login' });
    }
});

// Get students
app.get('/api/students', (req, res) => {
    const students = readJSONFile(studentsFile);
    res.json(students);
});

// Get teachers
app.get('/api/teachers', (req, res) => {
    const teachers = readJSONFile(teachersFile);
    res.json(teachers);
});

// Get principals
app.get('/api/principals', (req, res) => {
    const principals = readJSONFile(principalsFile);
    res.json(principals);
});

// Get classes
app.get('/api/classes', (req, res) => {
    const classes = readJSONFile(classesFile);
    res.json(classes);
});

// Get assignments
app.get('/api/assignments', (req, res) => {
    const assignments = readJSONFile(assignmentsFile);
    res.json(assignments);
});

// Create assignment (Teacher)
app.post('/api/assignments', (req, res) => {
    try {
        const assignment = req.body;
        assignment.id = Date.now();
        assignment.createdDate = new Date().toLocaleDateString();

        let assignments = readJSONFile(assignmentsFile);
        assignments.push(assignment);
        writeJSONFile(assignmentsFile, assignments);

        res.status(201).json({ message: 'Assignment created', assignment });
    } catch (err) {
        console.error('Assignment creation error:', err);
        res.status(500).json({ message: 'Error creating assignment' });
    }
});

// Get grades
app.get('/api/grades', (req, res) => {
    const grades = readJSONFile(gradesFile);
    res.json(grades);
});

// Submit grades (Teacher)
app.post('/api/grades', (req, res) => {
    try {
        const grade = req.body;
        grade.id = Date.now();
        grade.submittedDate = new Date().toLocaleDateString();

        let grades = readJSONFile(gradesFile);
        grades.push(grade);
        writeJSONFile(gradesFile, grades);

        res.status(201).json({ message: 'Grade submitted', grade });
    } catch (err) {
        console.error('Grade submission error:', err);
        res.status(500).json({ message: 'Error submitting grade' });
    }
});

// Get portfolio (Principal)
app.get('/api/portfolio', (req, res) => {
    try {
        const students = readJSONFile(studentsFile);
        const teachers = readJSONFile(teachersFile);
        const classes = readJSONFile(classesFile);
        const assignments = readJSONFile(assignmentsFile);

        const portfolio = {
            totalStudents: students.length,
            totalTeachers: teachers.length,
            totalClasses: classes.length,
            totalAssignments: assignments.length,
            students,
            teachers,
            classes
        };

        res.json(portfolio);
    } catch (err) {
        console.error('Portfolio error:', err);
        res.status(500).json({ message: 'Error fetching portfolio' });
    }
});

// Delete user (Principal)
app.delete('/api/users/:id', (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        let users = readJSONFile(usersFile);

        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return res.status(404).json({ message: 'User not found' });
        }

        const deletedUser = users.splice(userIndex, 1);
        writeJSONFile(usersFile, users);

        // Remove from specific role file
        if (deletedUser[0].role === 'student') {
            let students = readJSONFile(studentsFile);
            students = students.filter(s => s.id !== userId);
            writeJSONFile(studentsFile, students);
        }

        res.json({ message: 'User deleted', user: deletedUser[0] });
    } catch (err) {
        console.error('Delete user error:', err);
        res.status(500).json({ message: 'Error deleting user' });
    }
});

// Update user profile
app.put('/api/users/:id', (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const updatedData = req.body;

        let users = readJSONFile(usersFile);
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex === -1) {
            return res.status(404).json({ message: 'User not found' });
        }

        users[userIndex] = { ...users[userIndex], ...updatedData };
        writeJSONFile(usersFile, users);

        res.json({ message: 'User updated', user: users[userIndex] });
    } catch (err) {
        console.error('Update user error:', err);
        res.status(500).json({ message: 'Error updating user' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Initialize data files and start server
initializeDataFiles();

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════════════════════╗
    ║  🎓 NEW GLORY MODEL COLLEGE PORTAL - BACKEND SERVER  ║
    ╚═══════════════════════════════════════════════════════╝

    Server is running on: http://localhost:${PORT}

    📁 Data Storage Location: ${dataDir}

    Available Routes:
    - GET  /                      - Home page
    - GET  /api/users             - Get all users
    - POST /api/register          - Register new user
    - POST /api/login             - Login user
    - GET  /api/students          - Get all students
    - GET  /api/teachers          - Get all teachers
    - GET  /api/principals        - Get all principals
    - GET  /api/classes           - Get all classes
    - GET  /api/assignments       - Get all assignments
    - POST /api/assignments       - Create new assignment
    - GET  /api/grades            - Get all grades
    - POST /api/grades            - Submit grades
    - GET  /api/portfolio         - Get school portfolio
    - PUT  /api/users/:id         - Update user profile
    - DELETE /api/users/:id       - Delete user (Admin)

    Press Ctrl+C to stop the server
    ═══════════════════════════════════════════════════════
    `);
});
