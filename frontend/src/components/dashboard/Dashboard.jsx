import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import './Dashboard.scss'

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null);
    const [stats, setStats] = useState({
        projects: 0,
        services: 0,
        contacts: 0,
        unreadContacts: 0
    });
    const [recentProjects, setRecentProjects] = useState([]);
    const [recentContacts, setRecentContacts] = useState([]);
    const [popularServices, setPopularServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try{
            // Fetch current user

            const userResponse = await api.get('auth/me/');
            if (userResponse.data.success) {
                setUser(userResponse.data.user);
                setProfile(userResponse.data.profile || {});
            }


            // Fetch projects
            const projectsResponse = await api.get('projects/');
            setRecentProjects(projectsResponse.data.slice(0, 3));
            setStats(prev => ({ ...prev, projects: projectsResponse.data.length}));

            // Fetch projects
            const servicesResponse = await api.get('services/');
            setPopularServices(projectsResponse.data.filter(s => s.is_popular).slice(0, 3));
            setStats(prev => ({ ...prev, services: servicesResponse.data.length }));

            // Fetch contacts
            const contactsResponse = await api.get('contacts/');
            setRecentContacts(contactsResponse.data.slice(0, 3));
            setStats(prev => ({
                ...prev,
                contacts: contactsResponse.data.length,
                unreadContacts: contactsResponse.data.filter(c => !c.is_read).length
            }));
        } catch (error){
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        const handleLogout = () => {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
            navigate('/login');
        };

        const formatDate = (dateString) => {
            return new Date(dateString).toLocaleDateString('en-Us', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                weekday: 'long'
            });
        };

        if(loading) {
            return (
                <div className="dashboard-loading">
                    <div className="spinner"></div>
                    <p>Loading your dashboard...</p>
                </div>
            );
        }
        return (
            <div className="dashboard-loading">
                {/* Header */}
                <header className="dashboard-container">
                    <div className="header-left">
                        <h1> Welcome Back, {user?.first_name || user?.username}!</h1>
                            <p className="subtitle">Here's what's happening with your account today</p>
                    </div>
                    <div className="header-right">
                        <div className="user-profile-mini">
                            {profile?.profile_picture? (
                                <img src={profile.profile_picture} alt="Profile" className="profile-mini-img" />
                            ) : (
                                <div className="profile-mini-initial">
                                    {user?.username?.charAt(0).toUppercase()}
                                </div>
                            )}
                            <div className="user-info">
                                <span className="user-name">{user?.username}</span>
                                <span className="user-role">{user?.is_staff ? 'Admin' : 'User'}</span>
                            </div>
                        </div>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                            </button>
                    </div>
                </header>

                {/* Stats Overview */}
                <div className="stats-overview">
                    <div className="stat-card">
                        <div className="stat-icon">
                            <img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                        </div>
                        <div className="stat-content">
                            <h3>{stats.projects}</h3>
                            <p>Projects</p>
                            <Link to="/projects" className="stat-link">View all</Link>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">
                            <img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                        </div>
                        <div className="stat-content">
                            <h3>{stats.services}</h3>
                            <p>Services</p>
                            <Link to="/services" className="stat-link">View all</Link>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">
                            <img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                        </div>
                        <div clasName="stat-content">
                            <h3>{stats.contacts}</h3>
                            <p>Contacts</p>
                            {stats.unreadContacts > 0 && (
                                <span className="unread-badge">{stats.unreadContacts} unread</span>
                            )}
                            <Link to="/contacts" className="stat-link">View all</Link>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">
                             <img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>
                        </div>
                        <div className="stat-content">
                            <h3>1</h3>
                            <p>Active Profile</p>
                            <Link to="/profile" className="stat-link">View Profile</Link>
                        </div>
                    </div>
                </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* React Projects */}
                <div className= "dashboard-card">
                    <div className="card-header">
                        <h3>Recent Projects</h3>
                        <Link to="projects/" className="view-all">View all</Link>
                    </div>
                    <div className="card-content">
                    {recentProjects.length > 0 ? (
                        <ul className="project-list">
                            {recentProjects.map(project => (
                                <li key={project.id} className="project-item">
                                    <div className="project-info">
                                        <h4>{project.name}</h4>
                                        <p className="project-description">
                                            {project.description?.substring(0, 80)}...
                                        </p>
                                        <div className="project-meta">
                                            <span className={`status-badge ${project.featured ? 'featured' : 'normal'}`}
                                            >
                                                {project.featured ? 'Featured' : 'Active'}
                                            </span>
                                            <span className="project-date">
                                                Updated: {formatDate(project.updated_at || project.created_at)}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                       onClick={() => navigate(`/projects/${project.id}`)}
                                       className="project-action-btn"
                                    >
                                      View
                                    </button>
                                </li>
                            ))}
                        </ul>

                    ) : (
                        <p className="no-data">No projects yet? <Link to="/projects/new">Create your project</Link></p>
                    )}

                    </div>
                </div>


                {/* Recent Contacts */}
                <div className="dashboard-card">
                    <div className="card-header">
                       <h3>Recent Contacts</h3>
                       <Link to="/contacts/" className="view-all">View All</Link>
                    </div>
                    <div className="card-content">
                        {recentContacts.length > 0 ? (
                            <ul className="contact-list">
                                {recentContacts.map(contact => (
                                    <li key={contact.id} className={`contact-item ${!contact.is_read ? 'unread' : ''}`}>
                                        <div className="contact-avatar">
                                           {contact.name?.charAt(0).toUpperCase() || 'C'}
                                        </div>
                                        <div className="contact-info">
                                            <h4>{contact.name || 'Unknown Contact'}</h4>
                                            <p className="contact-email">{contact.email}</p>
                                            <p className="contact-message">
                                                {contact.message?.substring(0, 60)}...
                                            </p>
                                            <div className="contact-meta">
                                                <span className="contact-date">
                                                   {formatDate(contact.created_at)}
                                                </span>
                                                {!contact.is_read && (
                                                   <span className="unread-dot"></span>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                           <p className="no-data">No contacts yet.</p>
                        )}
                    </div>
                </div>

                {/* Popular Services */}
                <div className="dashboard-card">
                    <div className="card-header">
                       <h3>Popular Services</h3>
                       <Link to="services/" className="view-all">View all</Link>
                    </div>
                    <div className="card-content">
                        {popularServices.length > 0 ? (
                            <ul className="service-list">
                                {popularServices.map(service => (
                                    <li key={service.id} className="service-item">
                                        <div className="service-icon">
                                            {service.icon || '<img src="blue-white-starry-night-sky.jpg" alt="Home-icon"/>'}
                                        </div>
                                        <div className="service-info">
                                            <h4>{service.name}</h4>
                                            <p className="service-description">
                                               {service.description?.substring(0, 70)}...
                                            </p>
                                            <div className="service-meta">
                                                <span className="service-price">
                                                   {service.price ? `$${service.price}` : 'Free'}
                                                </span>
                                                {service.is_popular && (
                                                    <span className="popular-badge">Popular</span>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="no-data">No popular services marked yet</p>
                        )}
                    </div>

                </div>

                {/* Quick Actions & Profile Summary */}
                <div className="dashboard-card profile-summary">
                    <div className="card-header">
                        <h3>Your Profile</h3>
                        <Link to="/profile/edit" className="view-all"> Edit Profile</Link>
                    </div>
                    <div className="card-content">
                        <div className="profile-display">
                            {profile?.profile_picture ? (
                                <img src={profile.profile_picture} alt="Profile" className="profile-display-img" />
                            ) : (
                                <div className="profile-display-initial">
                                    {user?.username?.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <div className="profile-details">
                                <h4>{user?.first_name} {user?.last_name}</h4>
                                <p className="profile_username">@{user?.username}</p>
                                <p className="profile_username">@{user?.email}</p>

                                 {profile?.bio && (
                                     <div className="profile-bio">
                                        <p>{profile.bio}</p>
                                     </div>
                                 )}
                                 <div className="profile-meta">
                                    {profile?.phone && (
                                        <div className="meta-item">
                                            <span className="meta-label">Phone:</span>
                                            <span className="meta-value">{profile.phone}</span>
                                        </div>
                                    )}
                                    <div className="meta-item">
                                       <span className="meta-label">Member since:</span>
                                       <span className="meta-value">
                                          {formatDate(user?.date_joined)}
                                       </span>
                                 </div>
                                 <div className="meta-item">
                                    <span className="meta-label">Status</span>
                                    <span className={`status ${user?.is_active ? 'active' : 'inactive'}`}>
                                       {user?.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                 </div>
                            </div>
                        </div>
                    </div>
                    <div className="quick-actions">
                        <h4>Quick Actions</h4>
                        <div className="action-buttons">
                            <button
                               onClick={() => navigate('/projects/new')}
                               className="action-btn primary"
                            >
                               + New Project
                            </button>
                            <button
                               onClick={() => navigate('/contacts')}
                               className="action-btn secondary"
                            >
                               View Contacts
                            </button>
                            <button
                                onClick={() => navigate('/profile/edit')}
                                className="action-btn outline"
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <footer className="dashboard-footer">
            <p>
                {new Date().getFullYear()} Dashboard v1.0.
                Last updated: {new Date().toLocaleDateString()} .
                Data refreshes automatically
            </p>
        </footer>
    </div>
    );
};

export default Dashboard;




























