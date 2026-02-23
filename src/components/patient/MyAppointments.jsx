import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const patient = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (patient) {
      fetchAppointments();
      fetchDoctors();
    }
  }, []);

  const fetchAppointments = async () => {
    const res = await axios.get(
      `http://localhost:3000/appointments?patientId=${patient.id}`,
    );
    setAppointments(res.data);
  };

  const fetchDoctors = async () => {
    const res = await axios.get("http://localhost:3000/users?role=doctor");
    setDoctors(res.data);
  };

  const getDoctorName = (id) => {
    const doctor = doctors.find((doc) => doc.id == id);
    return doctor ? doctor.name : "Unknown";
  };

  const deleteAppointment = async (appointment) => {
    try {
      const confirm = window.confirm("Do you want to cancel this appoinment?");
      if (!confirm) return;
      await axios.patch(`http://localhost:3000/slots/${appointment.sloteId}`, {
        isBooked: false,
      });

      await axios.delete(
        `http://localhost:3000/appointments/${appointment.id}`,
      );

      toast.success("Appointment Cancelled");
      fetchAppointments();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please login to view appointments</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-2 sm:px-4 py-3 sm:py-5">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="bg-[var(--color-primary)] px-4 py-2">
          <h2 className="text-white font-semibold text-sm sm:text-base">
            My Appointments
          </h2>
        </div>

        <div className="p-3 sm:p-4">
          {appointments.length === 0 ? (
            <p className="text-gray-500 text-xs sm:text-sm">
              No appointments booked yet
            </p>
          ) : (
            <div className="space-y-2 sm:space-y-3">
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="border border-gray-200 rounded-md px-3 py-2
                         flex flex-col sm:flex-row 
                         sm:items-center sm:justify-between 
                         gap-2 sm:gap-3 
                         hover:shadow-sm transition"
                >
                  <div className="space-y-0.5">
                    <p className="font-medium text-slate-700 text-xs sm:text-sm">
                      {getDoctorName(appointment.doctorId)}
                    </p>

                    <p className="text-[11px] sm:text-xs text-gray-500">
                      📅 {appointment.date}
                    </p>

                    <p className="text-[11px] sm:text-xs text-gray-500">
                      ⏰ {appointment.time}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteAppointment(appointment)}
                    className="w-full sm:w-auto 
                           bg-red-500 hover:bg-red-600 
                           text-white text-[11px] sm:text-xs 
                           px-3 py-1.5 rounded-md transition"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
