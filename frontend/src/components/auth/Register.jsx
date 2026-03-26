import React, {useState} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import './Register.scss'; //for styling

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password2: '',
        first_name: '',
        last_name: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Client's side validation
        if (formData.password !== formData.password2) {
           setError('Passwords do not match');
           setLoading(false);
           return;
        }

        try{
            //Send registration data to Django API
            const response = await api.post('api/auth/register/', formData)
            console.log('Registration response:', response)

            if (response.status === 201 || response.data?.success) {
                alert('Registration successful! Login now.')
                navigate('/login');
            } else {
                setError(response.data.message || 'Registration Failed');
            }
        } catch (err) {
            // Handling Django validation error
            if (err.response?.data){
                if (typeof err.response.data === 'object') {
                    //Format django errors
                    const errors = Object.entries(err.response.data)
                      .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
                      .join('; ');
                    setError(errors);
                } else {
                    setError(err.response.data.detail || 'Registration field');
                }
            } else {
                setError('Network error. Please try again.');
            }
        } finally {
          setLoading(false);
        }
    };
    return (
        <div className="register-container">
            <div className="register-card">
                <h1>Create an Account</h1>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="first_name">First Name</label>
                            <input
                              type="text"
                              id="first_name"
                              name="first_name"
                              value={formData.first_name}
                              onChange={handleChange}
                              placeholder="Francis"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="last_name">Last Name</label>
                            <input
                              type="text"
                              id="last_name"
                              name="last_name"
                              value={formData.last_name}
                              onChange={handleChange}
                              placeholder="Captain"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="username">Username *</label>
                        <input
                          type="text"
                          id="username"
                          name="username"
                          value={formData.username}
                          onChange={handleChange}
                          placeholder="Francis360"
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email *</label>
                        <input
                          type="text"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="frannjoku200@gmail.com"
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label html="password">Password *</label>
                        <input
                          type="password"
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="......"
                          required
                        />
                    </div>

                    <div className="form-group">
                        <label html="password">Confirm Password *</label>
                        <input
                          type="password"
                          id="password2"
                          name="password2"
                          value={formData.password2}
                          onChange={handleChange}
                          placeholder="......"
                          required
                        />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>
                <div className="login-link">
                    You already have an account? <Link to="/login">Login Here</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
