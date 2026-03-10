import React, { useEffect, useState } from 'react';
import { getAppointmentsAPI, getDoctorsAPI } from '../services/allAPI';
import { Users, Calendar, Clock, Activity } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalDoctors: 0,
        totalAppointments: 0,
        todayAppointments: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [doctorsRes, appointmentsRes] = await Promise.all([
                getDoctorsAPI(),
                getAppointmentsAPI({ limit: 1000 }) // fetch all for simplistic count
            ]);

            let docCount = 0;
            if (doctorsRes.status === 200) {
                docCount = doctorsRes.data.length;
            }

            let apptCount = 0;
            let todayCount = 0;
            if (appointmentsRes.status === 200) {
                const appointments = appointmentsRes.data.appointments;
                apptCount = appointmentsRes.data.totalAppointments;

                const today = new Date().toISOString().split('T')[0];
                todayCount = appointments.filter(a => a.date === today).length;
            }

            setStats({
                totalDoctors: docCount,
                totalAppointments: apptCount,
                todayAppointments: todayCount
            });
        } catch (error) {
            console.error("Error fetching dashboard stats:", error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon, color }) => (
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 flex items-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-5 transition-all ${color}`}>
                {icon}
            </div>
            <div>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
                <h3 className="text-3xl font-extrabold text-gray-800">{loading ? '...' : value}</h3>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">Hospital Overview</h1>
                    <p className="text-gray-500 mt-1">Key metrics and quick administrative actions</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Active Doctors"
                    value={stats.totalDoctors}
                    icon={<Users size={28} className="text-blue-600 group-hover:scale-110 transition-transform" />}
                    color="bg-gradient-to-br from-blue-100 to-blue-200 border border-blue-200 shadow-inner group-hover:shadow-blue-200/50"
                />
                <StatCard
                    title="Total Patients"
                    value="+"
                    icon={<Activity size={28} className="text-emerald-600 group-hover:scale-110 transition-transform" />}
                    color="bg-gradient-to-br from-emerald-100 to-emerald-200 border border-emerald-200 shadow-inner group-hover:shadow-emerald-200/50"
                />
                <StatCard
                    title="All Appointments"
                    value={stats.totalAppointments}
                    icon={<Calendar size={28} className="text-purple-600 group-hover:scale-110 transition-transform" />}
                    color="bg-gradient-to-br from-purple-100 to-purple-200 border border-purple-200 shadow-inner group-hover:shadow-purple-200/50"
                />
                <StatCard
                    title="Today's Sessions"
                    value={stats.todayAppointments}
                    icon={<Clock size={28} className="text-orange-600 group-hover:scale-110 transition-transform" />}
                    color="bg-gradient-to-br from-orange-100 to-orange-200 border border-orange-200 shadow-inner group-hover:shadow-orange-200/50"
                />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mt-8 overflow-hidden">
                <div className="border-b border-gray-100 bg-slate-50/50 p-6">
                    <h2 className="text-xl font-bold text-gray-800">Quick Actions</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <a href="/admin/manage-staff" className="group flex flex-col items-center justify-center p-8 bg-white rounded-2xl hover:bg-blue-50 transition-all duration-300 border-2 border-slate-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Users size={32} className="text-blue-600" />
                        </div>
                        <span className="font-bold text-lg text-slate-800 group-hover:text-blue-700">Manage Staff</span>
                        <p className="text-sm text-slate-500 mt-2 text-center">Add, remove, or edit doctor & receptionist accounts</p>
                    </a>
                    <a href="/admin/appointments" className="group flex flex-col items-center justify-center p-8 bg-white rounded-2xl hover:bg-purple-50 transition-all duration-300 border-2 border-slate-100 hover:border-purple-200 hover:shadow-lg hover:-translate-y-1">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Calendar size={32} className="text-purple-600" />
                        </div>
                        <span className="font-bold text-lg text-slate-800 group-hover:text-purple-700">View Appointments</span>
                        <p className="text-sm text-slate-500 mt-2 text-center">Monitor all patient bookings across departments</p>
                    </a>
                    <a href="/receptionist/scheduler" className="group flex flex-col items-center justify-center p-8 bg-white rounded-2xl hover:bg-emerald-50 transition-all duration-300 border-2 border-slate-100 hover:border-emerald-200 hover:shadow-lg hover:-translate-y-1">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Clock size={32} className="text-emerald-600" />
                        </div>
                        <span className="font-bold text-lg text-slate-800 group-hover:text-emerald-700">Book Appointment</span>
                        <p className="text-sm text-slate-500 mt-2 text-center">Schedule a new session on behalf of a patient</p>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
