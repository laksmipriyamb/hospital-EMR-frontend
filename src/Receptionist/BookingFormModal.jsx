import React, { useState } from 'react';
import { bookAppointmentAPI } from '../services/allAPI';
import { X } from 'lucide-react';

const BookingFormModal = ({ doctor, date, slot, onClose }) => {
    const [patientType, setPatientType] = useState('new');
    const [formData, setFormData] = useState({
        patientId: '',
        name: '',
        mobile: '',
        purpose: '',
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const appointmentDetails = {
            doctorId: doctor._id,
            date,
            startTime: slot.startTime,
            endTime: slot.endTime,
            purpose: formData.purpose,
            notes: formData.notes
        };

        if (patientType === 'existing') {
            if (!formData.patientId) {
                setError('Please provide a Patient ID');
                setLoading(false);
                return;
            }
            appointmentDetails.patientId = formData.patientId;
        } else {
            if (!formData.name || !formData.mobile) {
                setError('Please provide Name and Mobile Number for new patient');
                setLoading(false);
                return;
            }
            appointmentDetails.newPatientDetails = {
                name: formData.name,
                mobile: formData.mobile
            };
        }

        try {
            const res = await bookAppointmentAPI(appointmentDetails);
            if (res.status === 201) {
                // Success
                onClose(true); // pass true to refresh slots
            } else {
                setError(res.response?.data?.message || 'Error booking appointment');
            }
        } catch (err) {
            setError('Server error while booking');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white">
                    <div>
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">Book Appointment</h2>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">Dr. {doctor.name}</span>
                            <span className="text-sm text-gray-500 font-medium">{date} • {slot.startTime}</span>
                        </div>
                    </div>
                    <button
                        onClick={() => onClose(false)}
                        className="p-2 bg-white text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors shadow-sm border border-gray-200"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm mb-6 flex items-center border border-red-200 font-medium">
                            <span className="mr-2">⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex bg-slate-100 p-1.5 rounded-xl shadow-inner">
                            <button
                                type="button"
                                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${patientType === 'new' ? 'bg-white shadow-sm text-blue-600 border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                                onClick={() => setPatientType('new')}
                            >
                                New Patient
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${patientType === 'existing' ? 'bg-white shadow-sm text-blue-600 border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                                onClick={() => setPatientType('existing')}
                            >
                                Existing Database Patient
                            </button>
                        </div>

                        {patientType === 'new' ? (
                            <div className="grid grid-cols-2 gap-6 animate-in slide-in-from-left-8 fade-in duration-300">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name *</label>
                                    <input
                                        type="text" name="name" required
                                        value={formData.name} onChange={handleChange}
                                        className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition-all font-medium"
                                        placeholder="Jane Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Mobile No *</label>
                                    <input
                                        type="text" name="mobile" required
                                        value={formData.mobile} onChange={handleChange}
                                        className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition-all font-medium"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="animate-in slide-in-from-right-8 fade-in duration-300">
                                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Patient Database ID *</label>
                                <input
                                    type="text" name="patientId" required
                                    value={formData.patientId} onChange={handleChange}
                                    placeholder="Enter unique ID (e.g. PT-123456)"
                                    className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition-all font-medium"
                                />
                            </div>
                        )}

                        <div className="pt-2">
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Purpose / Reason *</label>
                            <input
                                type="text" name="purpose" required
                                value={formData.purpose} onChange={handleChange}
                                placeholder="E.g., General Checkup, Fever, Consultation"
                                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition-all font-medium"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Notes (Optional)</label>
                            <textarea
                                name="notes" rows="3"
                                value={formData.notes} onChange={handleChange}
                                placeholder="Any additional symptoms or details..."
                                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-slate-50 focus:bg-white transition-all font-medium resize-none"
                            ></textarea>
                        </div>

                        <div className="pt-6 flex justify-end gap-4 border-t border-gray-100 mt-2">
                            <button
                                type="button"
                                onClick={() => onClose(false)}
                                className="px-6 py-3 text-gray-600 bg-white border-2 border-slate-200 rounded-xl hover:bg-slate-50 hover:text-gray-800 transition-colors font-bold"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className={`px-6 py-3 text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all font-bold shadow-sm ${loading ? 'opacity-70 cursor-not-allowed transform-none shadow-none text-blue-100' : ''}`}
                            >
                                {loading ? 'Processing...' : 'Confirm Appointment'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingFormModal;
