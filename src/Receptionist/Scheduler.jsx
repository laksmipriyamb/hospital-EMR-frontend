import React, { useEffect, useState } from 'react';
import { getDoctorsAPI, getSlotsAPI } from '../services/allAPI';
import BookingFormModal from './BookingFormModal';

const Scheduler = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(false);

    // Modal State
    const [showModal, setShowModal] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);

    useEffect(() => {
        fetchDoctors();
    }, []);

    useEffect(() => {
        if (selectedDoctor && selectedDate) {
            fetchSlots();
        } else {
            setSlots([]);
        }
    }, [selectedDoctor, selectedDate]);

    const fetchDoctors = async () => {
        try {
            const res = await getDoctorsAPI();
            if (res.status === 200) {
                setDoctors(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch doctors");
        }
    };

    const fetchSlots = async () => {
        try {
            setLoading(true);
            const res = await getSlotsAPI(selectedDoctor, selectedDate);
            if (res.status === 200) {
                setSlots(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch slots");
        } finally {
            setLoading(false);
        }
    };

    const handleSlotClick = (slot) => {
        if (slot.status === 'Available') {
            setSelectedSlot(slot);
            setShowModal(true);
        }
    };

    const handleCloseModal = (refresh = false) => {
        setShowModal(false);
        setSelectedSlot(null);
        if (refresh) fetchSlots();
    };

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-8 rounded-2xl shadow-lg text-white mb-8">
                <h1 className="text-3xl font-bold">Appointment Scheduler</h1>
                <p className="text-blue-100 mt-2">Manage patient bookings and doctor availability</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 -mt-12 mx-4">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Select Physician</label>
                    <select
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-white shadow-sm transition-all text-gray-800 font-medium cursor-pointer"
                        value={selectedDoctor}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                    >
                        <option value="">-- Choose a Doctor --</option>
                        {doctors.map(doc => (
                            <option key={doc._id} value={doc._id}>
                                Dr. {doc.name} - {doc.specialty}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Select Date</label>
                    <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-white shadow-sm transition-all text-gray-800 font-medium cursor-pointer"
                    />
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 min-h-[400px] mt-4">
                <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Available Time Slots</h2>

                {!selectedDoctor ? (
                    <div className="h-[300px] flex flex-col items-center justify-center text-gray-400 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <span className="text-2xl">👨‍⚕️</span>
                        </div>
                        <p className="text-lg font-medium">Please select a doctor to view their schedule</p>
                    </div>
                ) : loading ? (
                    <div className="h-[300px] flex justify-center items-center">
                        <div className="animate-spin rounded-full h-14 w-14 border-4 border-slate-100 border-t-blue-600"></div>
                    </div>
                ) : slots.length === 0 ? (
                    <div className="h-[300px] flex flex-col items-center justify-center text-gray-500 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-4xl mb-3">📅</span>
                        <p className="text-lg font-medium">No slots generated for this date.</p>
                        <p className="text-sm text-gray-400 mt-1">This may be outside their working hours.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {slots.map((slot, index) => (
                            <button
                                key={index}
                                onClick={() => handleSlotClick(slot)}
                                disabled={slot.status === 'Booked'}
                                className={`p-5 rounded-xl border-2 text-center transition-all duration-300 relative overflow-hidden group
                                    ${slot.status === 'Available'
                                        ? 'bg-white border-blue-100 text-blue-600 hover:border-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:-translate-y-1 cursor-pointer'
                                        : 'bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed'
                                    }
                                `}
                            >
                                <div className="font-bold text-lg">{slot.startTime}</div>
                                <div className={`text-xs mt-2 font-semibold tracking-wide uppercase ${slot.status === 'Available' ? 'group-hover:text-blue-100' : ''}`}>
                                    {slot.status}
                                </div>

                                {slot.status === 'Available' && (
                                    <div className="absolute inset-0 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 -z-10"></div>
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {showModal && (
                <BookingFormModal
                    doctor={doctors.find(d => d._id === selectedDoctor)}
                    date={selectedDate}
                    slot={selectedSlot}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};

export default Scheduler;
