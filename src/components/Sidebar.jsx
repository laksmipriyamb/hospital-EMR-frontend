import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, LayoutDashboard, Users, Calendar, Clock } from 'lucide-react';

const Sidebar = () => {
    const role = sessionStorage.getItem('role');
    const location = useLocation();

    const superAdminLinks = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
        { name: 'Manage Staff', path: '/admin/manage-staff', icon: <Users size={20} /> },
        { name: 'All Appointments', path: '/admin/appointments', icon: <Calendar size={20} /> },
    ];

    const doctorLinks = [
        { name: 'My Schedule', path: '/doctor', icon: <Calendar size={20} /> },
    ];

    const receptionistLinks = [
        { name: 'Dashboard', path: '/receptionist', icon: <LayoutDashboard size={20} /> },
        { name: 'Scheduler', path: '/receptionist/scheduler', icon: <Clock size={20} /> },
        { name: 'Appointments', path: '/receptionist/appointments', icon: <Calendar size={20} /> },
    ];

    let links = [];
    if (role === 'Super Admin') links = superAdminLinks;
    if (role === 'Doctor') links = doctorLinks;
    if (role === 'Receptionist') links = receptionistLinks;

    return (
        <aside className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen flex flex-col transition-all duration-300 shadow-xl z-20">
            <div className="h-16 flex items-center justify-center border-b border-slate-700/50 bg-slate-900/50">
                <Activity className="text-blue-400 mr-2" size={28} />
                <span className="font-bold text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">EMR Portal</span>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-3 overflow-y-auto">
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group ${isActive
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 justify-start text-white shadow-lg shadow-blue-900/50 scale-[1.02]'
                                : 'text-slate-300 hover:bg-slate-800/80 hover:text-white hover:scale-[1.02]'
                                }`}
                        >
                            <span className={`mr-4 transition-transform duration-300 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400 group-hover:scale-110'}`}>
                                {link.icon}
                            </span>
                            <span className="font-medium">{link.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-slate-700/50 text-center text-xs text-slate-500">
                &copy; {new Date().getFullYear()} Gravity EMR
            </div>
        </aside>
    );
};

export default Sidebar;
