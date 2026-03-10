import React from 'react';
import { Calendar, Users, Activity } from 'lucide-react';

const ReceptionistDashboard = () => {
    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">Reception Desk Overview</h1>

            <div className="bg-white rounded-2xl shadow-sm p-10 border border-gray-100 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-8 shadow-inner">
                    <Activity size={48} className="text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-3 tracking-tight">Welcome to EMR Booking</h2>
                <p className="text-gray-500 max-w-lg mb-10 text-lg">
                    Manage patient appointments efficiently. Select an action below to get started.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 w-full max-w-3xl">
                    <a href="/receptionist/scheduler" className="group flex flex-col lg:flex-row items-center p-8 bg-white border-2 border-slate-100 rounded-2xl hover:bg-blue-50/50 hover:border-blue-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl shadow-sm flex items-center justify-center mb-4 lg:mb-0 lg:mr-6 group-hover:scale-110 transition-transform group-hover:bg-blue-600 group-hover:text-white text-blue-600">
                            <Calendar size={32} />
                        </div>
                        <div className="text-center lg:text-left">
                            <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-700 mb-1">Book Appointment</h3>
                            <p className="text-slate-500 font-medium">Scheduler and slot booking</p>
                        </div>
                    </a>

                    <a href="/receptionist/appointments" className="group flex flex-col lg:flex-row items-center p-8 bg-white border-2 border-slate-100 rounded-2xl hover:bg-indigo-50/50 hover:border-indigo-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl shadow-sm flex items-center justify-center mb-4 lg:mb-0 lg:mr-6 group-hover:scale-110 transition-transform group-hover:bg-indigo-600 group-hover:text-white text-indigo-600">
                            <Users size={32} />
                        </div>
                        <div className="text-center lg:text-left">
                            <h3 className="text-xl font-bold text-gray-800 group-hover:text-indigo-700 mb-1">Manage Appointments</h3>
                            <p className="text-slate-500 font-medium">View, edit, or mark arrived</p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ReceptionistDashboard;
