import React, { useEffect, useState } from 'react';
import { getAppointmentsAPI, updateAppointmentAPI } from '../services/allAPI';
import { Calendar as CalendarIcon, Clock, User, FileText, CheckCircle } from 'lucide-react';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        fetchAppointments();
    }, [selectedDate]);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const res = await getAppointmentsAPI({ limit: 100, date: selectedDate });
            if (res.status === 200) {
                setAppointments(res.data.appointments);
            }
        } catch (error) {
            console.error("Error fetching doctor appointments:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddNote = async (id, currentNote) => {
        const newNote = prompt("Add/Update Examination Notes:", currentNote || '');
        if (newNote !== null) {
            try {
                const res = await updateAppointmentAPI(id, { notes: newNote });
                if (res.status === 200) {
                    fetchAppointments(); // Refresh
                } else {
                    alert('Failed to update notes');
                }
            } catch (err) {
                alert('Error updating notes');
            }
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">My Schedule</h1>
                    <p className="text-gray-500 mt-1">Manage your appointments and patient notes</p>
                </div>
                <div className="flex items-center space-x-3 bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <CalendarIcon className="text-blue-500 ml-2" size={20} />
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="bg-transparent border-none text-gray-700 font-medium focus:outline-none focus:ring-0 cursor-pointer"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-20">
                    <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-100 border-t-blue-600"></div>
                </div>
            ) : appointments.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CalendarIcon size={40} className="text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700">No appointments found</h3>
                    <p className="text-gray-500 mt-2 text-lg">You have a clear schedule for {selectedDate}</p>
                </div>
            ) : (
                <div className="grid gap-5">
                    {appointments.map(appt => (
                        <div key={appt._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

                                <div className="flex items-start gap-5 min-w-[200px]">
                                    <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-4 rounded-2xl text-blue-600 shadow-inner group-hover:scale-110 transition-transform">
                                        <Clock size={28} />
                                    </div>
                                    <div className="pt-1">
                                        <h3 className="text-xl font-bold text-gray-800 tracking-tight">
                                            {appt.startTime} - {appt.endTime}
                                        </h3>
                                        <span className={`inline-flex items-center mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                                             ${appt.status === 'Arrived' ? 'bg-green-100 text-green-700 border border-green-200' :
                                                appt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                                                    appt.status === 'Cancelled' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-gray-100 text-gray-700'}`}>
                                            {appt.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <div className="flex items-center text-gray-800 font-bold mb-2 text-lg">
                                        <User size={18} className="mr-2 text-blue-500" />
                                        {appt.patientId?.name || 'Unknown Patient'}
                                    </div>
                                    <p className="text-gray-600 flex items-start leading-relaxed">
                                        <FileText size={18} className="mr-2 mt-1 shrink-0 text-slate-400" />
                                        <span className="line-clamp-2">{appt.purpose}</span>
                                    </p>
                                </div>

                                <div className="flex flex-col items-end gap-3 shrink-0 min-w-[200px]">
                                    {appt.notes ? (
                                        <div className="text-sm bg-yellow-50/80 text-yellow-800 p-3 rounded-xl border border-yellow-200 max-w-xs text-right shadow-sm relative overflow-hidden">
                                            <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400"></div>
                                            <span className="italic block mb-1 font-medium">Notes:</span>
                                            {appt.notes}
                                        </div>
                                    ) : null}
                                    <button
                                        onClick={() => handleAddNote(appt._id, appt.notes)}
                                        className="text-sm bg-white border-2 border-blue-100 text-blue-600 hover:bg-blue-50 hover:border-blue-200 font-bold py-2 px-4 rounded-lg transition-colors shadow-sm"
                                    >
                                        {appt.notes ? 'Update Notes' : '+ Add Clinical Note'}
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DoctorDashboard;
