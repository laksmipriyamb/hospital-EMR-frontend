import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { Layout } from './Layout';
import './App.css';

// Admin Components
import AdminDashboard from './Admin/AdminDashboard';
import ManageUsers from './Admin/ManageUsers';

// Doctor Components
import DoctorDashboard from './Doctor/DoctorDashboard';

// Receptionist Components
import ReceptionistDashboard from './Receptionist/ReceptionistDashboard';
import Scheduler from './Receptionist/Scheduler';
import AppointmentList from './Receptionist/AppointmentList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Super Admin']} />}>
          <Route element={<Layout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/manage-staff" element={<ManageUsers />} />
            <Route path="/admin/appointments" element={<AppointmentList />} />
          </Route>
        </Route>

        {/* Doctor Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Doctor']} />}>
          <Route element={<Layout />}>
            <Route path="/doctor" element={<DoctorDashboard />} />
          </Route>
        </Route>

        {/* Receptionist Routes */}
        <Route element={<ProtectedRoute allowedRoles={['Receptionist', 'Super Admin']} />}>
          <Route element={<Layout />}>
            <Route path="/receptionist" element={<ReceptionistDashboard />} />
            <Route path="/receptionist/scheduler" element={<Scheduler />} />
            <Route path="/receptionist/appointments" element={<AppointmentList />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
