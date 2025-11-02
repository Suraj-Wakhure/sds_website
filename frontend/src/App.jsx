import React, { useState, useEffect } from 'react';
import './styles.css';

// API base URL - use the port your backend is running on
const API_BASE = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [view, setView] = useState('home');
  const [loading, setLoading] = useState(false);

  // Test backend connection on app start
  useEffect(() => {
    checkBackendConnection();
  }, []);

  const checkBackendConnection = async () => {
    try {
      const response = await fetch(`${API_BASE}/test`);
      const data = await response.json();
      console.log('Backend connection:', data.message);
    } catch (error) {
      console.error('Backend connection failed:', error);
    }
  };

  // Login with backend
  const handleLogin = async (email, password, userType) => {
    setLoading(true);
    
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, userType }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setUser(data.user);
        setRole(userType);
        
        if (userType === 'admin') {
          setView('admin-dashboard');
        } else if (userType === 'faculty') {
          setView('faculty-dashboard');
        }
        
        alert(data.message);
      } else {
        alert('Login failed');
      }
    } catch (error) {
      alert('Login error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    setRole(null);
    setView('home');
  };

  if (loading) {
    return <div className="loading">Loading SDS Portal...</div>;
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 SDS Portal - Software Development Section</h1>
        <nav className="nav">
          {/* Public Navigation */}
          <button 
            className={view === 'home' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('home')}
          >
            Home
          </button>
          <button 
            className={view === 'about' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('about')}
          >
            About
          </button>
          <button 
            className={view === 'members' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('members')}
          >
            Members
          </button>
          <button 
            className={view === 'projects' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('projects')}
          >
            Projects
          </button>
          <button 
            className={view === 'events' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('events')}
          >
            Events
          </button>
          <button 
            className={view === 'contact' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('contact')}
          >
            Contact
          </button>
          <button 
            className={view === 'request' ? 'nav-btn active' : 'nav-btn'} 
            onClick={() => setView('request')}
          >
            Request Project
          </button>

          {/* Admin Navigation */}
          {user && role === 'admin' && (
            <>
              <button 
                className={view === 'admin-dashboard' ? 'nav-btn active admin' : 'nav-btn admin'} 
                onClick={() => setView('admin-dashboard')}
              >
                Admin Dashboard
              </button>
              <button 
                className={view === 'manage-members' ? 'nav-btn active admin' : 'nav-btn admin'} 
                onClick={() => setView('manage-members')}
              >
                Manage Members
              </button>
              <button 
                className={view === 'manage-projects' ? 'nav-btn active admin' : 'nav-btn admin'} 
                onClick={() => setView('manage-projects')}
              >
                Manage Projects
              </button>
              <button 
                className={view === 'manage-events' ? 'nav-btn active admin' : 'nav-btn admin'} 
                onClick={() => setView('manage-events')}
              >
                Manage Events
              </button>
              <button 
                className={view === 'manage-reports' ? 'nav-btn active admin' : 'nav-btn admin'} 
                onClick={() => setView('manage-reports')}
              >
                Manage Reports
              </button>
            </>
          )}

          {/* Faculty Navigation */}
          {user && role === 'faculty' && (
            <button 
              className={view === 'faculty-dashboard' ? 'nav-btn active faculty' : 'nav-btn faculty'} 
              onClick={() => setView('faculty-dashboard')}
            >
              Faculty Dashboard
            </button>
          )}

          {/* Auth Buttons */}
          {!user ? (
            <button 
              className="nav-btn login" 
              onClick={() => setView('login')}
            >
              Login
            </button>
          ) : (
            <button className="nav-btn logout" onClick={handleLogout}>
              Logout ({role})
            </button>
          )}
        </nav>
      </header>

      <main className="main-content">
        {/* Public Views */}
        {view === 'home' && <Home />}
        {view === 'about' && <About />}
        {view === 'members' && <Members />}
        {view === 'projects' && <Projects />}
        {view === 'events' && <Events />}
        {view === 'contact' && <Contact />}
        {view === 'request' && <RequestProject />}
        
        {/* Login View */}
        {!user && view === 'login' && <AuthPanel handleLogin={handleLogin} />}
        
        {/* Admin Views */}
        {user && role === 'admin' && (
          <>
            {view === 'admin-dashboard' && <AdminDashboard />}
            {view === 'manage-members' && <ManageMembers />}
            {view === 'manage-projects' && <ManageProjects />}
            {view === 'manage-events' && <ManageEvents />}
            {view === 'manage-reports' && <ManageReports />}
          </>
        )}
        
        {/* Faculty Views */}
        {user && role === 'faculty' && view === 'faculty-dashboard' && (
          <FacultyDashboard />
        )}
      </main>

      <footer className="footer">
        <p>© 2025 SDS - Software Development Section | Built for Club Inductions</p>
      </footer>
    </div>
  );
}

// ========== PUBLIC COMPONENTS ==========

const Home = () => (
  <section className="page-section">
    <h2>Welcome to SDS Portal</h2>
    <div className="welcome-content">
      <p>Discover the world of software development with our club. Explore projects, meet members, and stay updated with events.</p>
      <div className="features">
        <div className="feature">
          <h3>🎯 Our Mission</h3>
          <p>To foster software development skills and create innovative solutions</p>
        </div>
        <div className="feature">
          <h3>🚀 What We Do</h3>
          <p>Projects, Workshops, Hackathons, and Collaborative Learning</p>
        </div>
        <div className="feature">
          <h3>👥 Join Us</h3>
          <p>Become part of our growing community of developers</p>
        </div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section className="page-section">
    <h2>About SDS</h2>
    <div className="about-content">
      <h3>Our Vision</h3>
      <p>To be the premier software development community that transforms ideas into impactful digital solutions.</p>
      
      <h3>What We Offer</h3>
      <ul>
        <li>Hands-on project development experience</li>
        <li>Technical workshops and training sessions</li>
        <li>Collaboration with industry professionals</li>
        <li>Platform to showcase your skills</li>
      </ul>
    </div>
  </section>
);

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await fetch(`${API_BASE}/members`);
      const data = await response.json();
      setMembers(data);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <h2>Active Members</h2>
      {loading ? (
        <p>Loading members from backend...</p>
      ) : (
        <div className="members-grid">
          {members.map(member => (
            <div key={member.id} className="member-card">
              <h3>{member.name}</h3>
              <p><strong>Role:</strong> {member.role}</p>
              <p><strong>Department:</strong> {member.department}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${API_BASE}/projects`);
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <h2>Project Showcase</h2>
      {loading ? (
        <p>Loading projects from backend...</p>
      ) : (
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className={`status ${project.status}`}>{project.status}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${API_BASE}/events`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <h2>Past Events</h2>
      {loading ? (
        <p>Loading events from Firebase...</p>
      ) : (
        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <small>Created: {new Date(event.createdAt).toLocaleDateString()}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

const Contact = () => (
  <section className="page-section">
    <h2>Contact Us</h2>
    <div className="contact-content">
      <p>📧 Email: sds@college.edu</p>
      <p>📱 Phone: +1 (555) 123-4567</p>
      <p>🏢 Location: Computer Science Department, Main Campus</p>
      <p>🌐 Website: www.sds-college.edu</p>
    </div>
  </section>
);

const RequestProject = () => {
  const [formData, setFormData] = useState({ title: '', description: '', contact: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Project request submitted successfully! We will contact you soon.');
    setFormData({ title: '', description: '', contact: '' });
  };

  return (
    <section className="page-section">
      <h2>Request a Project</h2>
      <form onSubmit={handleSubmit} className="project-request-form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Project Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Project Description"
            rows="4"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Your Contact Info (Email/Phone)"
            value={formData.contact}
            onChange={(e) => setFormData({...formData, contact: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="login-btn">Submit Request</button>
      </form>
    </section>
  );
};

// ========== AUTH PANEL ==========

function AuthPanel({ handleLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('admin');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    
    handleLogin(email, password, userType);
  };

  const quickLogin = (type) => {
    const demoAccounts = {
      admin: { email: 'admin@sds.com', password: 'password' },
      faculty: { email: 'faculty@sds.com', password: 'password' }
    };
    
    const account = demoAccounts[type];
    setEmail(account.email);
    setPassword(account.password);
    setUserType(type);
    
    // Auto-login after a short delay
    setTimeout(() => {
      handleLogin(account.email, account.password, type);
    }, 500);
  };

  return (
    <section className="page-section">
      <div className="auth-container">
        <h2>Login to SDS Portal</h2>
        
        {/* Quick Login Buttons */}
        <div className="quick-login">
          <h4>Quick Login:</h4>
          <div className="quick-buttons">
            <button 
              className="nav-btn admin" 
              onClick={() => quickLogin('admin')}
            >
              Login as Admin
            </button>
            <button 
              className="nav-btn faculty" 
              onClick={() => quickLogin('faculty')}
            >
              Login as Faculty
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>User Type:</label>
            <select 
              value={userType} 
              onChange={(e) => setUserType(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="faculty">Faculty Advisor</option>
            </select>
          </div>
          
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="login-btn">Login</button>
        </form>
        
        <div className="demo-accounts">
          <h4>Demo Accounts:</h4>
          <p><strong>Admin:</strong> admin@sds.com / password</p>
          <p><strong>Faculty:</strong> faculty@sds.com / password</p>
        </div>
      </div>
    </section>
  );
}

// ========== ADMIN COMPONENTS ==========

const AdminDashboard = () => (
  <section className="page-section">
    <h2>Admin Dashboard</h2>
    <div className="dashboard-grid">
      <div className="dashboard-card">
        <h3>📊 Members Management</h3>
        <p>Add, edit, or remove club members</p>
      </div>
      <div className="dashboard-card">
        <h3>🚀 Projects Management</h3>
        <p>Control project visibility and details</p>
      </div>
      <div className="dashboard-card">
        <h3>📅 Events Management</h3>
        <p>Create and organize events</p>
      </div>
      <div className="dashboard-card">
        <h3>📑 Reports Management</h3>
        <p>Upload and generate project reports</p>
      </div>
    </div>
  </section>
);

const ManageMembers = () => {
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: '', department: '' });
  const [editingMember, setEditingMember] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '', department: '' });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await fetch(`${API_BASE}/members`);
      const data = await response.json();
      setMembers(data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  const addMember = async () => {
    if (newMember.name && newMember.email && newMember.role) {
      try {
        const response = await fetch(`${API_BASE}/members`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newMember),
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          setNewMember({ name: '', email: '', role: '', department: '' });
          fetchMembers();
        } else {
          alert(data.message || 'Error adding member');
        }
      } catch (error) {
        alert('Error adding member: ' + error.message);
      }
    } else {
      alert('Please fill all required fields');
    }
  };

  const startEdit = (member) => {
    setEditingMember(member.id);
    setEditForm({
      name: member.name,
      email: member.email,
      role: member.role,
      department: member.department
    });
  };

  const cancelEdit = () => {
    setEditingMember(null);
    setEditForm({ name: '', email: '', role: '', department: '' });
  };

  const updateMember = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/members/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm),
      });
      
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        setEditingMember(null);
        setEditForm({ name: '', email: '', role: '', department: '' });
        fetchMembers();
      } else {
        alert(data.message || 'Error updating member');
      }
    } catch (error) {
      alert('Error updating member: ' + error.message);
    }
  };

  const deleteMember = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        const response = await fetch(`${API_BASE}/members/${id}`, {
          method: 'DELETE',
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          fetchMembers();
        } else {
          alert(data.message || 'Error deleting member');
        }
      } catch (error) {
        alert('Error deleting member: ' + error.message);
      }
    }
  };

  return (
    <section className="page-section">
      <h2>Manage Members</h2>
      
      <div className="management-form">
        <h3>{editingMember ? 'Edit Member' : 'Add New Member'}</h3>
        <div className="form-column">
          <input
            type="text"
            placeholder="Name *"
            value={editingMember ? editForm.name : newMember.name}
            onChange={(e) => editingMember
              ? setEditForm({...editForm, name: e.target.value})
              : setNewMember({...newMember, name: e.target.value})
            }
          />
          <input
            type="email"
            placeholder="Email *"
            value={editingMember ? editForm.email : newMember.email}
            onChange={(e) => editingMember
              ? setEditForm({...editForm, email: e.target.value})
              : setNewMember({...newMember, email: e.target.value})
            }
          />
          <input
            type="text"
            placeholder="Role *"
            value={editingMember ? editForm.role : newMember.role}
            onChange={(e) => editingMember
              ? setEditForm({...editForm, role: e.target.value})
              : setNewMember({...newMember, role: e.target.value})
            }
          />
          <input
            type="text"
            placeholder="Department"
            value={editingMember ? editForm.department : newMember.department}
            onChange={(e) => editingMember
              ? setEditForm({...editForm, department: e.target.value})
              : setNewMember({...newMember, department: e.target.value})
            }
          />
          {editingMember ? (
            <div className="form-row" style={{gridTemplateColumns: '1fr 1fr', gap: '0.5rem'}}>
              <button onClick={() => updateMember(editingMember)} className="nav-btn admin">
                Update Member
              </button>
              <button onClick={cancelEdit} className="nav-btn logout">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={addMember} className="nav-btn admin">Add Member</button>
          )}
        </div>
      </div>

      <div className="members-list">
        <h3>Current Members ({members.length})</h3>
        {members.map(member => (
          <div key={member.id} className="member-card">
            <div className="member-info">
              {editingMember === member.id ? (
                <div className="edit-form">
                  <h4>Editing: {member.name}</h4>
                  <input
                    type="text"
                    placeholder="Name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={editForm.role}
                    onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <input
                    type="text"
                    placeholder="Department"
                    value={editForm.department}
                    onChange={(e) => setEditForm({...editForm, department: e.target.value})}
                  />
                </div>
              ) : (
                <>
                  <h4>{member.name}</h4>
                  <p>Email: {member.email}</p>
                  <p>Role: {member.role}</p>
                  <p>Department: {member.department}</p>
                  <p>Joined: {new Date(member.joinDate).toLocaleDateString()}</p>
                </>
              )}
            </div>
            <div className="member-actions">
              {editingMember === member.id ? (
                <>
                  <button onClick={() => updateMember(member.id)} className="nav-btn admin">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="nav-btn logout">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(member)} className="nav-btn">
                    Edit
                  </button>
                  <button 
                    className="nav-btn logout" 
                    onClick={() => deleteMember(member.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ title: '', description: '', status: 'active' });
  const [editingProject, setEditingProject] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', status: 'active' });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${API_BASE}/projects`);
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const addProject = async () => {
    if (newProject.title && newProject.description) {
      try {
        const response = await fetch(`${API_BASE}/projects`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProject),
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          setNewProject({ title: '', description: '', status: 'active' });
          fetchProjects();
        }
      } catch (error) {
        alert('Error adding project: ' + error.message);
      }
    }
  };

  const startEdit = (project) => {
    setEditingProject(project.id);
    setEditForm({
      title: project.title,
      description: project.description,
      status: project.status
    });
  };

  const cancelEdit = () => {
    setEditingProject(null);
    setEditForm({ title: '', description: '', status: 'active' });
  };

  const updateProject = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        setEditingProject(null);
        setEditForm({ title: '', description: '', status: 'active' });
        fetchProjects();
      }
    } catch (error) {
      alert('Error updating project: ' + error.message);
    }
  };

  const deleteProject = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        const response = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          fetchProjects();
        }
      } catch (error) {
        alert('Error deleting project: ' + error.message);
      }
    }
  };

  return (
    <section className="page-section">
      <h2>Manage Projects</h2>
      
      <div className="management-form">
        <h3>{editingProject ? 'Edit Project' : 'Add New Project'}</h3>
        <div className="form-column">
          <input
            type="text"
            placeholder="Project Title"
            value={editingProject ? editForm.title : newProject.title}
            onChange={(e) => editingProject
              ? setEditForm({...editForm, title: e.target.value})
              : setNewProject({...newProject, title: e.target.value})
            }
          />
          <textarea
            placeholder="Project Description"
            rows="3"
            value={editingProject ? editForm.description : newProject.description}
            onChange={(e) => editingProject
              ? setEditForm({...editForm, description: e.target.value})
              : setNewProject({...newProject, description: e.target.value})
            }
          />
          <select 
            value={editingProject ? editForm.status : newProject.status}
            onChange={(e) => editingProject
              ? setEditForm({...editForm, status: e.target.value})
              : setNewProject({...newProject, status: e.target.value})
            }
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
          {editingProject ? (
            <div className="form-row" style={{gridTemplateColumns: '1fr 1fr', gap: '0.5rem'}}>
              <button onClick={() => updateProject(editingProject)} className="nav-btn admin">
                Update Project
              </button>
              <button onClick={cancelEdit} className="nav-btn logout">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={addProject} className="nav-btn admin">Add Project</button>
          )}
        </div>
      </div>

      <div className="projects-list">
        <h3>Current Projects ({projects.length})</h3>
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-info">
              {editingProject === project.id ? (
                <div className="edit-form">
                  <h4>Editing: {project.title}</h4>
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={editForm.title}
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    style={{marginBottom: '1rem'}}
                  />
                  <textarea
                    placeholder="Project Description"
                    rows="3"
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                    style={{marginBottom: '1rem'}}
                  />
                  <select 
                    value={editForm.status}
                    onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              ) : (
                <>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <p>Status: <span className={`status ${project.status}`}>{project.status}</span></p>
                  <p>Visibility: {project.visibility}</p>
                  <p>Created: {new Date(project.createdAt).toLocaleDateString()}</p>
                </>
              )}
            </div>
            <div className="project-actions">
              {editingProject === project.id ? (
                <>
                  <button onClick={() => updateProject(project.id)} className="nav-btn admin">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="nav-btn logout">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(project)} className="nav-btn">
                    Edit
                  </button>
                  <button onClick={() => deleteProject(project.id)} className="nav-btn logout">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '' });
  const [editingEvent, setEditingEvent] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', date: '', location: '' });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${API_BASE}/events`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const addEvent = async () => {
    if (newEvent.title && newEvent.description && newEvent.date) {
      try {
        const response = await fetch(`${API_BASE}/events`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newEvent),
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          setNewEvent({ title: '', description: '', date: '', location: '' });
          fetchEvents();
        } else {
          alert(data.message || 'Error adding event');
        }
      } catch (error) {
        alert('Error adding event: ' + error.message);
      }
    } else {
      alert('Please fill all required fields');
    }
  };

  const startEdit = (event) => {
    setEditingEvent(event.id);
    setEditForm({
      title: event.title,
      description: event.description,
      date: event.date.split('T')[0], // Format date for input
      location: event.location
    });
  };

  const cancelEdit = () => {
    setEditingEvent(null);
    setEditForm({ title: '', description: '', date: '', location: '' });
  };

  const updateEvent = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/events/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm),
      });
      
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        setEditingEvent(null);
        setEditForm({ title: '', description: '', date: '', location: '' });
        fetchEvents();
      } else {
        alert(data.message || 'Error updating event');
      }
    } catch (error) {
      alert('Error updating event: ' + error.message);
    }
  };

  const deleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        const response = await fetch(`${API_BASE}/events/${id}`, {
          method: 'DELETE',
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          fetchEvents();
        } else {
          alert(data.message || 'Error deleting event');
        }
      } catch (error) {
        alert('Error deleting event: ' + error.message);
      }
    }
  };

  return (
    <section className="page-section">
      <h2>Manage Events</h2>
      
      <div className="management-form">
        <h3>{editingEvent ? 'Edit Event' : 'Create New Event'}</h3>
        <div className="form-column">
          <input
            type="text"
            placeholder="Event Title *"
            value={editingEvent ? editForm.title : newEvent.title}
            onChange={(e) => editingEvent
              ? setEditForm({...editForm, title: e.target.value})
              : setNewEvent({...newEvent, title: e.target.value})
            }
          />
          <textarea
            placeholder="Event Description *"
            rows="3"
            value={editingEvent ? editForm.description : newEvent.description}
            onChange={(e) => editingEvent
              ? setEditForm({...editForm, description: e.target.value})
              : setNewEvent({...newEvent, description: e.target.value})
            }
          />
          <input
            type="date"
            value={editingEvent ? editForm.date : newEvent.date}
            onChange={(e) => editingEvent
              ? setEditForm({...editForm, date: e.target.value})
              : setNewEvent({...newEvent, date: e.target.value})
            }
          />
          <input
            type="text"
            placeholder="Location"
            value={editingEvent ? editForm.location : newEvent.location}
            onChange={(e) => editingEvent
              ? setEditForm({...editForm, location: e.target.value})
              : setNewEvent({...newEvent, location: e.target.value})
            }
          />
          {editingEvent ? (
            <div className="form-row" style={{gridTemplateColumns: '1fr 1fr', gap: '0.5rem'}}>
              <button onClick={() => updateEvent(editingEvent)} className="nav-btn admin">
                Update Event
              </button>
              <button onClick={cancelEdit} className="nav-btn logout">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={addEvent} className="nav-btn admin">Create Event</button>
          )}
        </div>
      </div>

      <div className="events-list">
        <h3>Current Events ({events.length})</h3>
        {events.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-info">
              {editingEvent === event.id ? (
                <div className="edit-form">
                  <h4>Editing: {event.title}</h4>
                  <input
                    type="text"
                    placeholder="Event Title"
                    value={editForm.title}
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <textarea
                    placeholder="Event Description"
                    rows="3"
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={editForm.location}
                    onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                  />
                </div>
              ) : (
                <>
                  <h4>{event.title}</h4>
                  <p>{event.description}</p>
                  <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                  <p><strong>Location:</strong> {event.location}</p>
                  <small>Created: {new Date(event.createdAt).toLocaleDateString()}</small>
                </>
              )}
            </div>
            <div className="event-actions">
              {editingEvent === event.id ? (
                <>
                  <button onClick={() => updateEvent(event.id)} className="nav-btn admin">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="nav-btn logout">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(event)} className="nav-btn">
                    Edit
                  </button>
                  <button 
                    onClick={() => deleteEvent(event.id)} 
                    className="nav-btn logout"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
const ManageReports = () => {
  const [reports, setReports] = useState([]);
  const [newReport, setNewReport] = useState({ name: '', description: '' });
  const [editingReport, setEditingReport] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_BASE}/reports`);
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const addReport = async () => {
    if (newReport.name) {
      try {
        const response = await fetch(`${API_BASE}/reports`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newReport),
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          setNewReport({ name: '', description: '' });
          fetchReports();
        } else {
          alert(data.message || 'Error adding report');
        }
      } catch (error) {
        alert('Error adding report: ' + error.message);
      }
    } else {
      alert('Please enter a report name');
    }
  };

  const startEdit = (report) => {
    setEditingReport(report.id);
    setEditForm({
      name: report.name,
      description: report.description
    });
  };

  const cancelEdit = () => {
    setEditingReport(null);
    setEditForm({ name: '', description: '' });
  };

  const updateReport = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/reports/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm),
      });
      
      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        setEditingReport(null);
        setEditForm({ name: '', description: '' });
        fetchReports();
      } else {
        alert(data.message || 'Error updating report');
      }
    } catch (error) {
      alert('Error updating report: ' + error.message);
    }
  };

  const deleteReport = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        const response = await fetch(`${API_BASE}/reports/${id}`, {
          method: 'DELETE',
        });
        
        const data = await response.json();
        if (response.ok) {
          alert(data.message);
          fetchReports();
        } else {
          alert(data.message || 'Error deleting report');
        }
      } catch (error) {
        alert('Error deleting report: ' + error.message);
      }
    }
  };

  return (
    <section className="page-section">
      <h2>Manage Reports</h2>
      
      <div className="management-form">
        <h3>{editingReport ? 'Edit Report' : 'Add New Report'}</h3>
        <div className="form-column">
          <input
            type="text"
            placeholder="Report Name *"
            value={editingReport ? editForm.name : newReport.name}
            onChange={(e) => editingReport
              ? setEditForm({...editForm, name: e.target.value})
              : setNewReport({...newReport, name: e.target.value})
            }
          />
          <textarea
            placeholder="Report Description"
            rows="3"
            value={editingReport ? editForm.description : newReport.description}
            onChange={(e) => editingReport
              ? setEditForm({...editForm, description: e.target.value})
              : setNewReport({...newReport, description: e.target.value})
            }
          />
          {editingReport ? (
            <div className="form-row" style={{gridTemplateColumns: '1fr 1fr', gap: '0.5rem'}}>
              <button onClick={() => updateReport(editingReport)} className="nav-btn admin">
                Update Report
              </button>
              <button onClick={cancelEdit} className="nav-btn logout">
                Cancel
              </button>
            </div>
          ) : (
            <div className="form-row">
              <button onClick={addReport} className="nav-btn admin">Add Report</button>
              <button className="nav-btn faculty">Upload File</button>
            </div>
          )}
        </div>
      </div>

      <div className="reports-list">
        <h3>Current Reports ({reports.length})</h3>
        {reports.map(report => (
          <div key={report.id} className="report-item">
            <div className="report-info">
              {editingReport === report.id ? (
                <div className="edit-form">
                  <h4>Editing: {report.name}</h4>
                  <input
                    type="text"
                    placeholder="Report Name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    style={{marginBottom: '0.5rem'}}
                  />
                  <textarea
                    placeholder="Report Description"
                    rows="3"
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  />
                </div>
              ) : (
                <>
                  <h4>{report.name}</h4>
                  <p>{report.description}</p>
                  <small>Uploaded: {new Date(report.uploadDate).toLocaleDateString()}</small>
                </>
              )}
            </div>
            <div className="report-actions">
              {editingReport === report.id ? (
                <>
                  <button onClick={() => updateReport(report.id)} className="nav-btn admin">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="nav-btn logout">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button className="nav-btn">Generate PDF</button>
                  <button onClick={() => startEdit(report)} className="nav-btn">
                    Edit
                  </button>
                  <button 
                    onClick={() => deleteReport(report.id)} 
                    className="nav-btn logout"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
// ========== FACULTY DASHBOARD ==========

const FacultyDashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_BASE}/reports`);
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async (reportId, reportName) => {
    try {
      const response = await fetch(`${API_BASE}/reports/${reportId}/download`);
      const data = await response.json();
      alert(`Downloading: ${reportName}\n\nDownload URL: ${data.downloadUrl}`);
    } catch (error) {
      alert('Error downloading report: ' + error.message);
    }
  };

  return (
    <section className="page-section">
      <h2>Faculty Advisor Dashboard</h2>
      
      <div className="dashboard-overview">
        <div className="stats">
          <div className="stat-card">
            <h3>Total Reports</h3>
            <p className="stat-number">{reports.length}</p>
          </div>
        </div>
      </div>

      <div className="reports-section">
        <h3>Available Project Reports</h3>
        {loading ? (
          <p>Loading reports from backend...</p>
        ) : reports.length === 0 ? (
          <p>No reports available</p>
        ) : (
          <div className="reports-list">
            {reports.map(report => (
              <div key={report.id} className="report-item">
                <div className="report-info">
                  <h4>{report.name}</h4>
                  <p>{report.description}</p>
                  <small>Uploaded: {new Date(report.uploadDate).toLocaleDateString()}</small>
                </div>
                <button 
                  onClick={() => downloadReport(report.id, report.name)}
                  className="download-btn"
                >
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default App;