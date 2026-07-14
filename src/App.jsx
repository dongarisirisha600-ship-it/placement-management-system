import { useEffect, useMemo, useState } from 'react';
import './App.css';
import heroImage from './assets/hero.png';

const STORAGE_LOGIN = 'pms_login';
const STORAGE_THEME = 'pms_theme';
const STORAGE_STUDENTS = 'pms_students';
const SESSION_PAGE = 'pms_lastPage';
const SESSION_SEARCH = 'pms_search';

const initialStudents = [
  {
    id: 'S-101',
    name: 'Amrita Rao',
    email: 'amrita.rao@college.edu',
    course: 'Computer Science',
    batch: '2025',
    status: 'Active',
    campus: 'Mothadaka',
  },
  {
    id: 'S-102',
    name: 'Karthik Sharma',
    email: 'karthik.sharma@college.edu',
    course: 'Information Technology',
    batch: '2024',
    status: 'Active',
    campus: 'Mothadaka',
  },
  {
    id: 'S-103',
    name: 'Nisha Patel',
    email: 'nisha.patel@college.edu',
    course: 'Electronics & Communication',
    batch: '2025',
    status: 'Inactive',
    campus: 'Mothadaka',
  },
  {
    id: 'S-104',
    name: 'Rohit Verma',
    email: 'rohit.verma@college.edu',
    course: 'Mechanical Engineering',
    batch: '2023',
    status: 'Active',
    campus: 'Mothadaka',
  },
];

const initialFormData = {
  name: '',
  email: '',
  course: 'Computer Science',
  batch: '2025',
  status: 'Active',
  campus: 'Mothadaka',
};

const getStoredJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const formatTime = () => new Date().toLocaleString();

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [lastDeleted, setLastDeleted] = useState(null);
  const [loginFields, setLoginFields] = useState({ email: '', password: '' });

  useEffect(() => {
    const savedUser = getStoredJson(STORAGE_LOGIN, null);
    const savedTheme = localStorage.getItem(STORAGE_THEME) || 'light';
    const savedStudents = getStoredJson(STORAGE_STUDENTS, initialStudents);
    const savedPage = sessionStorage.getItem(SESSION_PAGE) || 'dashboard';
    const savedSearch = sessionStorage.getItem(SESSION_SEARCH) || '';

    if (savedUser) {
      setUser(savedUser);
    }
    setTheme(savedTheme);
    setStudents(Array.isArray(savedStudents) && savedStudents.length ? savedStudents : initialStudents);
    setCurrentPage(savedPage);
    setSearchTerm(savedSearch);
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_LOGIN, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_LOGIN);
    }
  }, [user]);

  useEffect(() => {
    sessionStorage.setItem(SESSION_PAGE, currentPage);
    sessionStorage.setItem(SESSION_SEARCH, searchTerm);
  }, [currentPage, searchTerm]);

  useEffect(() => {
    if (currentPage !== 'manage') {
      setEditingId(null);
      setFormData(initialFormData);
    }
  }, [currentPage]);

  const filteredStudents = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return students;

    return students.filter((student) => {
      return [student.name, student.email, student.course, student.batch, student.status, student.campus]
        .some((value) => value.toLowerCase().includes(term));
    });
  }, [searchTerm, students]);

  const totalStudents = students.length;
  const activeStudents = students.filter((student) => student.status === 'Active').length;
  const inactiveStudents = totalStudents - activeStudents;

  const addActivity = (type, detail) => {
    setRecentActivity((previous) => [
      { id: `${Date.now()}`, time: formatTime(), type, detail },
      ...previous,
    ].slice(0, 8));
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    window.setTimeout(() => setMessage(null), 4200);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (!loginFields.email.trim() || !loginFields.password.trim()) {
      showMessage('error', 'Email and password are required.');
      return;
    }

    const userProfile = {
      email: loginFields.email,
      name: 'Placement Admin',
      lastLogin: new Date().toISOString(),
    };

    setUser(userProfile);
    setCurrentPage('dashboard');
    showMessage('success', 'Login saved in Local Storage and session restored.');
    addActivity('Login', `User logged in as ${loginFields.email}`);
    setLoginFields({ email: '', password: '' });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
    setSearchTerm('');
    setEditingId(null);
    setFormData(initialFormData);
    localStorage.removeItem(STORAGE_LOGIN);
    showMessage('info', 'Logout completed and login data cleared.');
    addActivity('Logout', 'User session ended and login data cleared.');
  };

  const handleThemeToggle = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
    addActivity('Theme', `Switched to ${theme === 'light' ? 'Dark' : 'Light'} mode`);
  };

  const openPage = (page) => {
    setCurrentPage(page);
    addActivity('Navigate', `Opened ${page === 'dashboard' ? 'Dashboard' : 'Student Manager'}`);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData(initialFormData);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validateRecord = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.course.trim()) {
      return 'Name, email, and course are required fields.';
    }
    if (!formData.email.includes('@')) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleSaveRecord = (event) => {
    event.preventDefault();
    const error = validateRecord();
    if (error) {
      showMessage('error', error);
      return;
    }

    if (editingId) {
      setStudents((current) => current.map((student) => (
        student.id === editingId ? { ...student, ...formData } : student
      )));
      showMessage('success', 'Student record updated and saved to Local Storage.');
      addActivity('Update', `Updated ${formData.name}`);
    } else {
      const newRecord = {
        id: `S-${Date.now()}`,
        ...formData,
      };
      setStudents((current) => [newRecord, ...current]);
      showMessage('success', 'New student record added and saved to Local Storage.');
      addActivity('Create', `Added ${formData.name}`);
    }

    resetForm();
    setCurrentPage('manage');
  };

  const handleEditRecord = (student) => {
    setEditingId(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      batch: student.batch,
      status: student.status,
      campus: student.campus,
    });
    setCurrentPage('manage');
  };

  const handleDeleteRecord = (student) => {
    const confirmDelete = window.confirm(`Delete ${student.name} from records?`);
    if (!confirmDelete) return;

    setStudents((current) => current.filter((record) => record.id !== student.id));
    setLastDeleted(student);
    showMessage('success', `${student.name} deleted and Local Storage updated.`);
    addActivity('Delete', `Deleted ${student.name}`);
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) return;
    setStudents((current) => [lastDeleted, ...current]);
    showMessage('success', `${lastDeleted.name} restored from undo.`);
    addActivity('Undo', `Restored ${lastDeleted.name}`);
    setLastDeleted(null);
  };

  const sessionLastPage = sessionStorage.getItem(SESSION_PAGE) || 'dashboard';
  const sessionSearchTerm = sessionStorage.getItem(SESSION_SEARCH) || 'none';

  if (!user) {
    return (
      <div className="auth-shell">
        <section className="login-pane">
          <div className="login-header">
            <img src={heroImage} alt="Campus illustration" />
            <div>
              <p className="badge">Placement Dashboard</p>
              <h1>Login to continue</h1>
              <p>Use any email and password to simulate authentication. Login data is stored in Local Storage.</p>
            </div>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={loginFields.email}
                onChange={(event) => setLoginFields((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="admin@placement.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                value={loginFields.password}
                onChange={(event) => setLoginFields((prev) => ({ ...prev, password: event.target.value }))}
                placeholder="Enter password"
                required
              />
            </label>
            <button type="submit" className="primary-button">Sign In</button>
          </form>

          <div className="login-note">
            <p>Demo credentials are generated in code. Local Storage stores login persistence after refresh.</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="badge">Placement Management System</p>
          <h1>Welcome back, {user.name}</h1>
          <p className="subtext">Persisted theme, login session, and student records without a backend.</p>
        </div>

        <div className="header-actions">
          <button type="button" className="ghost-button" onClick={handleThemeToggle}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <button type="button" className="danger-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <nav className="page-nav">
        <button className={currentPage === 'dashboard' ? 'active' : ''} onClick={() => openPage('dashboard')}>Dashboard</button>
        <button className={currentPage === 'manage' ? 'active' : ''} onClick={() => openPage('manage')}>Student Records</button>
      </nav>

      {message && (
        <div className={`toast toast-${message.type}`}>
          {message.text}
        </div>
      )}

      {currentPage === 'dashboard' ? (
        <main className="dashboard-grid">
          <section className="stats-panel">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p>{totalStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Active Students</h3>
              <p>{activeStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Inactive Students</h3>
              <p>{inactiveStudents}</p>
            </div>
            <div className="stat-card">
              <h3>Last Session Page</h3>
              <p>{sessionLastPage}</p>
            </div>
          </section>

          <section className="dashboard-content">
            <div className="dashboard-card">
              <div className="card-title">
                <h2>Student records</h2>
                <span>All active course enrolments persisted in Local Storage.</span>
              </div>
              <div className="record-summary">
                <p><strong>Saved records:</strong> {students.length}</p>
                <p><strong>Search state:</strong> {sessionSearchTerm || 'none'}</p>
              </div>
              <div className="overview-grid">
                {students.slice(0, 3).map((student) => (
                  <article key={student.id} className="overview-card">
                    <h3>{student.name}</h3>
                    <p>{student.course}</p>
                    <p>{student.email}</p>
                    <p>{student.status}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="dashboard-card activity-card">
              <div className="card-title">
                <h2>Recent activity</h2>
                <span>Actions are stored while the app is open.</span>
              </div>
              <ul>
                {recentActivity.length > 0 ? (
                  recentActivity.map((activity) => (
                    <li key={activity.id}>
                      <strong>{activity.type}</strong>
                      <span>{activity.detail}</span>
                      <small>{activity.time}</small>
                    </li>
                  ))
                ) : (
                  <li>No recent actions yet.</li>
                )}
              </ul>
            </div>
          </section>
        </main>
      ) : (
        <main className="manage-grid">
          <section className="manage-form-card">
            <div className="card-title">
              <h2>{editingId ? 'Edit Student' : 'Add Student'}</h2>
              <span>{editingId ? 'Update an existing record' : 'Create a new record'}</span>
            </div>
            <form className="record-form" onSubmit={handleSaveRecord}>
              <label>
                Full name
                <input name="name" value={formData.name} onChange={handleFormChange} placeholder="Student name" />
              </label>
              <label>
                Email address
                <input name="email" value={formData.email} onChange={handleFormChange} placeholder="student@example.com" />
              </label>
              <label>
                Course
                <input name="course" value={formData.course} onChange={handleFormChange} placeholder="Course name" />
              </label>
              <div className="split-inputs">
                <label>
                  Batch year
                  <input name="batch" value={formData.batch} onChange={handleFormChange} placeholder="2025" />
                </label>
                <label>
                  Campus
                  <input name="campus" value={formData.campus} onChange={handleFormChange} placeholder="Mothadaka" />
                </label>
              </div>
              <label>
                Status
                <select name="status" value={formData.status} onChange={handleFormChange}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
              <div className="form-actions">
                <button type="submit" className="primary-button">{editingId ? 'Save Changes' : 'Add Student'}</button>
                <button type="button" className="ghost-button" onClick={resetForm}>Reset</button>
              </div>
            </form>
            {lastDeleted && (
              <div className="undo-panel">
                <p>Deleted record available to restore.</p>
                <button type="button" className="secondary-button" onClick={handleUndoDelete}>Undo Delete</button>
              </div>
            )}
          </section>

          <section className="records-panel">
            <div className="records-header">
              <div>
                <h2>Student records</h2>
                <p>Search, edit, and delete records with immediate Local Storage updates.</p>
              </div>
              <input
                type="search"
                value={searchTerm}
                placeholder="Search students..."
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <div className="records-table-wrapper">
              <table className="records-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Batch</th>
                    <th>Status</th>
                    <th>Campus</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.course}</td>
                        <td>{student.batch}</td>
                        <td>{student.status}</td>
                        <td>{student.campus}</td>
                        <td className="actions-cell">
                          <button type="button" className="ghost-button small" onClick={() => handleEditRecord(student)}>Edit</button>
                          <button type="button" className="danger-button small" onClick={() => handleDeleteRecord(student)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="empty-row">No matching records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
