import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const name = sessionStorage.getItem('name');
    const role = sessionStorage.getItem('role');

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/80 h-16 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm transition-all">
            <div className="flex items-center">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 hidden sm:block">
                    {role} Dashboard
                </h2>
            </div>

            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3 bg-slate-50 py-1.5 px-3 rounded-full border border-slate-100 shadow-sm">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-600 shadow-inner">
                        <User size={18} className="drop-shadow-sm" />
                    </div>
                    <div className="hidden md:block pr-2">
                        <p className="text-sm font-semibold text-gray-800 leading-tight">{name}</p>
                        <p className="text-xs text-blue-600 font-medium">{role}</p>
                    </div>
                </div>

                <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

                <button
                    onClick={handleLogout}
                    className="flex items-center justify-center w-10 h-10 sm:w-auto sm:px-4 sm:space-x-2 text-gray-500 hover:text-red-600 transition-all duration-200 rounded-xl hover:bg-red-50 hover:shadow-sm"
                    title="Logout"
                >
                    <LogOut size={18} className="transition-transform group-hover:-translate-x-1" />
                    <span className="hidden sm:inline text-sm font-semibold">Sign Out</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
