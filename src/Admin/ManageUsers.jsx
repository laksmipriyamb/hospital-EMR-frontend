import React, { useState } from 'react';
import { createUserAPI } from '../services/allAPI';
import { Users } from 'lucide-react';

const ManageUsers = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Doctor',
        specialty: '',
        workingHours: { start: '09:00', end: '17:00' },
        slotDuration: 15
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'start' || name === 'end') {
            setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, [name]: value } }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const res = await createUserAPI(formData);
            if (res.status === 201) {
                setMessage({ text: 'User created successfully!', type: 'success' });
                // Reset form
                setFormData({
                    name: '', email: '', password: '', role: 'Doctor', specialty: '',
                    workingHours: { start: '09:00', end: '17:00' }, slotDuration: 15
                });
            } else {
                setMessage({ text: res.response?.data?.message || 'Error creating user', type: 'error' });
            }
        } catch (error) {
            setMessage({ text: 'Server error', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-500">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Users size={120} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Create New Staff</h2>
                <p className="text-slate-300 text-lg mt-2 font-medium">Add a new Doctor or Receptionist to the hospital system.</p>
            </div>

            <div className="p-8 md:p-10 bg-slate-50/50">
                {message.text && (
                    <div className={`p-4 rounded-xl mb-8 flex items-center ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        <div className={`p-2 rounded-full mr-3 ${message.type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                            {message.type === 'success' ? '✓' : '!'}
                        </div>
                        <span className="font-semibold">{message.text}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name} onChange={handleChange}
                                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email} onChange={handleChange}
                                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Password</label>
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password} onChange={handleChange}
                                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">System Role</label>
                            <select
                                name="role"
                                value={formData.role} onChange={handleChange}
                                className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white cursor-pointer"
                            >
                                <option value="Doctor">Doctor</option>
                                <option value="Receptionist">Receptionist</option>
                                <option value="Super Admin">Super Admin</option>
                            </select>
                        </div>
                    </div>

                    {formData.role === 'Doctor' && (
                        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center">
                                <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">👨‍⚕️</span>
                                Doctor Schedule Profile
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-sm border border-blue-100/50">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Specialty / Dept.</label>
                                    <input
                                        type="text"
                                        name="specialty"
                                        required
                                        value={formData.specialty} onChange={handleChange}
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                                        placeholder="e.g. Cardiology"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Slot Duration (Mins)</label>
                                    <input
                                        type="number"
                                        name="slotDuration"
                                        min="5" max="60"
                                        required
                                        value={formData.slotDuration} onChange={handleChange}
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Shift Start Time</label>
                                    <input
                                        type="time"
                                        name="start"
                                        required
                                        value={formData.workingHours.start} onChange={handleChange}
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Shift End Time</label>
                                    <input
                                        type="time"
                                        name="end"
                                        required
                                        value={formData.workingHours.end} onChange={handleChange}
                                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-800 font-medium bg-slate-50 focus:bg-white"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg py-4 px-10 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${loading ? 'opacity-70 cursor-not-allowed transform-none shadow-none' : ''}`}
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Processing...
                                </span>
                            ) : (
                                'Create Staff Member'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ManageUsers;
