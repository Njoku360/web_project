import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/axiosConfig';

const NewProject = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        project_type: '',
        location: '',
        area: '',
        duration_of_construction: '',
        budget: '',
        completion_date: '',
        featured: '',
        main_images: null,
        gallery: '',
        slug: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Create FormData for file uploads
        const formDataToSend = new FormData();

        // Append all files
        Object.keys(formData).forEach(key => {
            if (key === 'main_images' && formData.main_images) {
                formDataToSend.append(key, formData.image);
            } else if (key === 'gallery' && formData.gallery.length > 0) {
                formData.gallery.forEach(file => {
                    formDataToSend.append('gallery', file);
                });
            } else if (formData[key] !== null && formData[key] !== '') {
                formDataToSend.append(key, formData[key]);
            }
        });

        try {
            // Create new project - uses your Existing API
            const response = await api.post('projects/', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert('Project created successfully!');
            navigate(`/projects/${response.data.id}`);
        } catch (error) {
            setError('Failed to create project. Please check if all forms have being completed.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked, files} = e.target;

        if (type === 'file') {
            if (name === 'main_images') {
                // for uploading just one file
                setFormData(prev => ({ ...prev, main_images: files[0] }));
                // if you want to upload more than one file
            } else if (name === 'gallery') {
                setFormData(prev => ({ ...prev, gallery: Array.from(files) }));
            }
        } else if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value}));
        }
    };

    return (
        <div>
            <h1>Create New Project</h1>

            {error && <div>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title *</label>
                    <input
                       type="text"
                       name="title"
                       value={formData.title}
                       onChange={handleChange}
                       placeholder="Project title"
                       required
                    />
                </div>

                <div>
                    <label>Description</div>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Project Type</label>
                    <select
                       name="project_type"
                       value={formData.project_type}
                       onChange={handleChange}
                    >
                       <option value="">Select type</option>
                       <option value="residential">Residential</option>
                       <option value="commercial">Commercial</option>
                       <option value="industrial">Industrial</option>
                    </select>
                </div>

                <div>
                    <label>Location</label>
                    <input
                       type="text"
                       name="location"
                       value={formData.location}
                       onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Area (sq ft)</label>
                    <input
                       type="number"
                       name="area"
                       value={formData.area}
                       onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Duration (months)</div>
                    <input
                        type="number"
                        name="duration_of_construction"
                        value={formData.duration_of_construction}
                        onChange={handleChange}
                    />

                <button type="submit">Create Project</button>
                <button type="button" onClick={() => navigate('/projects')}>
                    Cancel
                </button>
            </form>
        </div>
    );
};

export default NewProject;