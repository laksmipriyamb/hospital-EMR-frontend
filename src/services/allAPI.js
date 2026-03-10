import commonAPI from "./commonAPI";
import serverURL from "./serverURL";

// Set Auth Token in headers
const getAuthHeaders = () => {
    const token = sessionStorage.getItem('token');
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
};

/* --- Auth APIs --- */
export const loginAPI = async (user) => {
    return await commonAPI("POST", `${serverURL}/api/auth/login`, user, "");
}
export const registerAPI = async (user) => {
    return await commonAPI("POST", `${serverURL}/api/auth/register`, user, "");
}

/* --- User APIs --- */
export const createUserAPI = async (user) => {
    return await commonAPI("POST", `${serverURL}/api/users`, user, getAuthHeaders());
}
export const getDoctorsAPI = async () => {
    return await commonAPI("GET", `${serverURL}/api/doctors`, "", getAuthHeaders());
}

/* --- Slot APIs --- */
export const getSlotsAPI = async (doctorId, date) => {
    return await commonAPI("GET", `${serverURL}/api/slots?doctorId=${doctorId}&date=${date}`, "", getAuthHeaders());
}

/* --- Appointment APIs --- */
export const bookAppointmentAPI = async (appointmentDetails) => {
    return await commonAPI("POST", `${serverURL}/api/appointments`, appointmentDetails, getAuthHeaders());
}
export const getAppointmentsAPI = async (params = {}) => {
    const queryStr = new URLSearchParams(params).toString();
    const url = `${serverURL}/api/appointments${queryStr ? `?${queryStr}` : ''}`;
    return await commonAPI("GET", url, "", getAuthHeaders());
}
export const updateAppointmentAPI = async (id, updateDetails) => {
    return await commonAPI("PUT", `${serverURL}/api/appointments/${id}`, updateDetails, getAuthHeaders());
}
export const deleteAppointmentAPI = async (id) => {
    return await commonAPI("DELETE", `${serverURL}/api/appointments/${id}`, {}, getAuthHeaders());
}
export const markArrivedAPI = async (id) => {
    return await commonAPI("POST", `${serverURL}/api/appointments/${id}/arrive`, {}, getAuthHeaders());
}