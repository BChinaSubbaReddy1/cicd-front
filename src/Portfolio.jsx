import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Portfolio.css";

export default function Portfolio() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  
  // State for "Add Project" functionality
  const [showAddModal, setShowAddModal] = useState(false);
  const [projects, setProjects] = useState([
    { id: 1, title: "E-Commerce Dashboard", desc: "React dashboard with data viz." },
    { id: 2, title: "Task Manager", desc: "Kanban board with Drag & Drop." }
  ]);
  const [newProject, setNewProject] = useState({ title: "", desc: "" });

  // 1. Check if user is logged in on load
  useEffect(() => {
    const sessionUser = sessionStorage.getItem("csrid"); // Get ID from Login
    if (!sessionUser) {
      // If no session, redirect to Login
      navigate("/");
    } else {
      setUser("User " + sessionUser); // In real app, fetch name from API
    }
  }, [navigate]);

  // 2. Logout Function
  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  // 3. Handle Adding a Project
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title || !newProject.desc) return;

    const project = {
      id: projects.length + 1,
      title: newProject.title,
      desc: newProject.desc
    };

    setProjects([...projects, project]); // Add to list
    setNewProject({ title: "", desc: "" }); // Reset form
    setShowAddModal(false); // Close modal
  };

  return (
    <div className="portfolio-wrapper">
      <div className="wrap">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="card profile-card">
            <div className="me">
              <div className="avatar">YN</div>
              <div>
                <h1>{user || "Your Name"}</h1>
                <p className="lead">Developer</p>
              </div>
            </div>

            <nav className="nav">
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>

            <div className="separator"></div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">
          
          {/* HEADER / HERO */}
          <section className="card hero">
            <h2>Welcome back!</h2>
            <p className="lead">
              You are successfully logged in. Manage your projects below.
            </p>
          </section>

          {/* PROJECTS SECTION */}
          <section id="projects">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h3 className="section-title">My Projects</h3>
              <button className="add-btn" onClick={() => setShowAddModal(true)}>
                + Add Project
              </button>
            </div>

            {/* ADD PROJECT MODAL (Simple Inline Form) */}
            {showAddModal && (
              <div className="card add-form">
                <h4>Add New Project</h4>
                <form onSubmit={handleAddProject}>
                  <input 
                    type="text" 
                    placeholder="Project Title" 
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                    required
                  />
                  <textarea 
                    placeholder="Description" 
                    rows="3"
                    value={newProject.desc}
                    onChange={(e) => setNewProject({...newProject, desc: e.target.value})}
                    required
                  ></textarea>
                  <div className="form-actions">
                    <button type="submit" className="save-btn">Save</button>
                    <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            {/* PROJECT LIST */}
            <div className="projects-grid">
              {projects.map((proj) => (
                <article key={proj.id} className="card project">
                  <div className="project-content">
                    <h3>{proj.title}</h3>
                    <p>{proj.desc}</p>
                    <div className="project-links">
                      <a href="#">View Details →</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}