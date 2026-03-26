import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../api/axiosConfig';

const ProjectDetail = () =>{
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        //Use existing API endpoint
        api.get('projects/${id}/')
           .then(response => {
               setProject(response.data);
               setLoading(false);
           })
           .catch(error => {
               console.error('Error:', error);
               navigate('/projects');
           });
    },  [id]);
    const handleDelete = () => {
        if (window.confirm('Do you want to delete this project?')) {
        // Use the existing API endpoint
        api.delete('projects/${id}/')
           .then(() => {
               alert('Project Deleted');
               navigate('/projects');
           })
           .catch(error => console.error('Error:', error));
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!project) return <div>Project not found</div>;

    return (
        <div>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
            <button onClick={() =>navigate('/projects/${id}/edit')}>Edit Project</button>
            <button onClick={handleDelete}>Delete Project</button>
            <button onClick={() => navigate('/projects')}>Back to projects</button>
        </div>
    );
};

export default ProjectDetail