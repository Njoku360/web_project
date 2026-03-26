
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import './Projects.scss';

const Projects = () => {
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showFeatured, setShowFeatured] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    useEffect(() => {
        filterProjects();
    }, [projects, searchTerm, statusFilter, showFeatured, ]);

    const fetchProjects = async () => {
        try {
            const response = await api.get('projects/');
            setProjects(response.data);
        }   catch (error) {
            console.error('Error fetching projects:', error);
            if (error.response?.status === 401) {
                try {
                    const refreshToken = localStorage.getItem('refresh_token');
                    if (refreshToken) {
                        const refreshResponse = await api.post('auth/refresh/', {
                            refresh: refreshToken
                        });

                        localStorage.setItem('access_token', refreshResponse.data.access);

                        const retryResponse = await api.get('projects/');
                        setProjects(retryResponse.data);
                        return;
                    }
                } catch (refreshError) {
                    console.log('Token refresh failed:', refreshError);
                }

                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                navigate('auth/login');
                return;

            }
        }   finally {
            setLoading(false);
        }
    };

    const filterProjects = () => {
        let filtered = [...projects];

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(project =>
                project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                project.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Status Filter
        if (statusFilter === 'featured') {
            filtered = filtered.filter(project => project.featured);
        }

        else if (showFeatured) {
            filtered = filtered.filter(project => project.featured);
        }

        setFilteredProjects(filtered);
    };

    const handleMarkFeatured = async (projectId) => {
        try {
            await api.patch(`projects/${projectId}/mark_featured/`);

            // Update local state
            setProjects(prevProjects =>
                prevProjects.map(project =>
                    project.id === projectId
                    ? { ...project, featured: true }
                    : project
                )
            );

            alert('Project marked as featured');
        }   catch (error) {
            console.error('Error marking project as featured:', error);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            weekday: 'short'
        });
    };

    const handleCreateProject = () => {
        navigate('/projects/new');
    };

    if (loading) {
        return (
            <div className="projects-loading">
                <div className="spinner"></div>
                <p>Loading projects...</p>
            </div>
        );
    }

    return (
        <div className="projects-container">
            {/* Header */}
            <div className="projects-header">
                <div>
                    <h1>Projects</h1>
                    <p className="subtitle">Manage and track all your projects</p>
                </div>
                <button onClick={handleCreateProject} className="create-btn">
                    + New Project
                </button>
            </div>

            {/* Filters */}
            <div className="filters-section">
                <div className="search-bar">
                    <input
                    type="text"
                    placeholder="Search for projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                    />
                    <span className="search-icon"><img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                    </span>
                </div>

                <div className="filter-controls">
                    <div className="filter-group">
                        <label className="filter-label">Filter by:</label>
                        <select
                           value={statusFilter}
                           onChange={(e) => setStatusFilter(e.target.value)}
                           className="filter-select"
                        >
                           <option value="all">All Projects</option>
                           <option value="featured">Featured only</option>
                        </select>
                    </div>

                    <div className="toggle-filter">
                        <label className="toggle-label">
                            <input
                               type="checkbox"
                               checked={showFeatured}
                               onChange={(e) => setShowFeatured(e.target.checked)}
                               className="toggle-input"
                            />
                            <span className="toggle-slider"></span>
                            <span className="toggle-text">ShowFeatured Only</span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="projects-stats">
                <div className="stat-card">
                    <div className="stat-icon"><img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/></div>
                    <div className="stat-content">
                        <h3>{projects.length}</h3>
                        <p>Total Projects</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/></div>
                    <div className="stat-content">
                        <h3>{projects.filter(p => p.featured).length}</h3>
                        <p>Featured Projects</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/></div>
                    <div className="stat-content">
                        <h3>{projects.length}</h3>
                        <p>Active Projects</p>
                    </div>
                </div>
            </div>

            {/* Projects Grid/List */}
            <div className="projects-content">
                {filteredProjects.length > 0 ? (
                    <div className="projects-grid">
                        {filteredProjects.map(project => (
                            <div key={project.id} className="project-card">
                                <div className="project-card-header">
                                    <div className="project-status">
                                        <span className={`status-badge ${project.featured ? 'featured' : 'active'}`}>
                                            {project.featured ? 'Featured' : 'Active'}
                                        </span>
                                    </div>
                                    <div className="project-actions">
                                        <button
                                           onClick={() => handleMarkFeatured(project.id)}
                                           className="action-btn"
                                           disabled={project.featured}
                                           title={project.featured ? 'Already featured' : 'Mark as featured'}
                                        >
                                           {project.featured ?
                                               '<img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>'
                                               : 'Mark Featured'}
                                        </button>
                                        <button
                                           onClick={() => navigate(`/projects/${project.id}`)}
                                           className="view-btn"
                                        >
                                           View
                                        </button>
                                    </div>
                                </div>

                                <div className="project-card-body">
                                    <h3 className="project-title">{project.name}</h3>
                                    <p className="project-description">
                                        {project.description || 'No description provided'}
                                    </p>

                                    <div className="project-meta">
                                        <div className="meta-item">
                                            <span className="meta-label">Created:</span>
                                            <span className="meta-value">
                                                {formatDate(project.created_at)}
                                            </span>
                                        </div>
                                        <div className="meta-item">
                                            <span className="meta-label">Updated:</span>
                                            <span className="meta-value">
                                                {formatDate(project.updated_at || project.created_at)}
                                            </span>
                                        </div>
                                    </div>

                                    {project.technologies && (
                                        <div className="project-technologies">
                                            <span className="tech-label">Technologies:</span>
                                            <div className="tech-tags">
                                                {project.technologies.split(',').map((tech, index) => (
                                                    <span key={index} className="tech-tags">
                                                       {tech.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>


                                <div className="project-card-footer">
                                    <div className="project-id">
                                        ID: #{project.id}
                                    </div>
                                    <div className="project-actions-mini">
                                        <button
                                            onClick={() => navigate(`/projects/${project.id}/edit`)}
                                            className="edit-btn"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => console.log('Delete project', project.id)}
                                            className="delete-btn"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-projects">
                        <div className="empty-state">
                            <div className="empty-icon"><img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                            </div>
                            <h3>No projects found</h3>
                            <p>
                                {searchTerm || statusFilter !== 'all' || showFeatured
                                    ? 'Try changing your filters or search terms'
                                    : 'Create your project to get started'}
                            </p>
                            <button onClick={handleCreateProject} className="create-first-btn">
                               + Create New Project
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;





