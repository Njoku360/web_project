import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import PrivateRoute from './components/common/PrivateRoute';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import NewProject from './components/projects/new/NewProject';
import ProjectDetail from './components/projects/detail/ProjectDetail';
import Projects from './components/projects/Projects';
import Services from './components/services/Services';
import Contacts from './components/contacts/Contacts';
import Profile from './components/profile/Profile';
import EditProfile from './components/profile/EditProfile';
import './styles/main.scss';

function App() {
 return (
   <Router>
        <Routes>
         <Route path="/" element={<Navigate to="/login" />} />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />

           {/* Protected Routes */}
           <Route path="/dashboard" element={
             <PrivateRoute>
               <Dashboard />
             </PrivateRoute>
           } />
           <Route path="/projects/new" element={
              <PrivateRoute>
                <NewProject />
              </PrivateRoute>
           } />
           <Route path="/projects/:id" element={
             <PrivateRoute>
               <ProjectDetail />
             </PrivateRoute>
           } />
           <Route path="/projects" element={
             <PrivateRoute>
               <Projects />
             </PrivateRoute>
           } />
           <Route path="/services" element={
             <PrivateRoute>
               <Services />
             </PrivateRoute>
           } />
           <Route path="/contacts" element={
             <PrivateRoute>
               <Contacts />
             </PrivateRoute>
           } />
           <Route path="/profile" element={
           <PrivateRoute>
             <Profile />
           </PrivateRoute>
           } />
           <Route path="/profile" element={
           <PrivateRoute>
             <EditProfile />
           </PrivateRoute>
           }
           />
        </Routes>
    </Router>
 );
}
export default App;
