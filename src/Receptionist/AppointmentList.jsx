import React, { useEffect, useState } from 'react';
import { getAppointmentsAPI, deleteAppointmentAPI, markArrivedAPI } from '../services/allAPI';
import { Calendar, Trash2, CheckCircle, Search } from 'lucide-react';

const AppointmentList = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterDate, setFilterDate] = useState('');

    useEffect(() => {
        fetchAppointments();
    }, [filterDate]);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const params = { limit: 50 };
            if (filterDate) params.date = filterDate;

            const res = await getAppointmentsAPI(params);
            if (res.status === 200) {
                setAppointments(res.data.appointments);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (window.confirm("Are you sure you want to cancel this appointment?")) {
            try {
                const res = await deleteAppointmentAPI(id);
                if (res.status === 200) {
                    fetchAppointments();
                } else {
                    alert('Error cancelling appointment');
                }
            } catch (err) {
                alert('Server error');
            }
        }
    };

    const handleArrive = async (id) => {
        try {
            const res = await markArrivedAPI(id);
            if (res.status === 200) {
                fetchAppointments();
            } else {
                alert('Error marking arrival');
            }
        } catch (err) {
            alert('Server error');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-800">All Appointments</h1>

                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                    <Search size={18} className="text-gray-400" />
                    <input
                        type="date"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        className="bg-transparent border-none focus:ring-0 text-sm text-gray-700 outline-none"
                    />
                    {filterDate && (
                        <button onClick={() => setFilterDate('')} className="text-xs text-blue-600 hover:underline">
                            Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-gray-100 text-slate-600 text-sm">
                                <th className="p-4 font-semibold">Patient</th>
                                <th className="p-4 font-semibold">Doctor</th>
                                <th className="p-4 font-semibold">Date & Time</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan="5" className="p-8 text-center"><div className="animate-spin inline-block w-6 h-6 border-[3px] border-current border-t-transparent text-blue-600 rounded-full" role="status" aria-label="loading"></div></td></tr>
                            ) : appointments.length === 0 ? (
                                <tr><td colSpan="5" className="p-8 text-center text-gray-500">No appointments found.</td></tr>
                            ) : appointments.map((appt) => (
                                <tr key={appt._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-900">{appt.patientId?.name || 'Unknown'}</div>
                                        <div className="text-xs text-gray-500">{appt.patientId?.patientId}</div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700">Dr. {appt.doctorId?.name}</td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-gray-800">{appt.date}</div>
                                        <div className="text-xs text-gray-500">{appt.startTime}</div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                            ${appt.status === 'Arrived' ? 'bg-green-100 text-green-800' :
                                                appt.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                                                    appt.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {appt.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {appt.status === 'Scheduled' && (
                                                <button
                                                    onClick={() => handleArrive(appt._id)}
                                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                    title="Mark Arrived"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                            {appt.status !== 'Cancelled' && (
                                                <button
                                                    onClick={() => handleCancel(appt._id)}
                                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Cancel Appointment"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AppointmentList;
