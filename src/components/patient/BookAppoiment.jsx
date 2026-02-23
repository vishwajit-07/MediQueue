import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function BookAppointment() {
  const today = new Date();

  const [doctorId, setDoctorId] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [holidayDates, setHolidayDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [slots, setSlots] = useState([]);

  const patient = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const res = await axios.get(
      "http://localhost:3000/users?role=doctor&isVerified=true",
    );
    setDoctors(res.data);
  };

  const fetchHolidays = async (id) => {
    const res = await axios.get(
      `http://localhost:3000/holidays?doctorId=${id}`,
    );
    const dates = res.data.map((h) => h.date);
    setHolidayDates(dates);
  };

  const fetchSlots = async (doctorId, date) => {
    const formatted = date.toLocaleDateString("en-CA").split("T")[0];

    const res = await axios.get(
      `http://localhost:3000/slots?doctorId=${doctorId}&date=${formatted}`,
    );
    setSlots(res.data);
    console.log("fetchslot run", res.data, doctorId, formatted);
  };

  const handleDoctorChange = (e) => {
    const id = e.target.value;
    setDoctorId(id);
    setSelectedDate(null);
    setSlots([]);
    fetchHolidays(id);
  };

  const handleDateClick = (date) => {
    const formatted = date.toISOString().split("T")[0];

    if (date < today) {
      toast.error("Cannot select past date");
      return;
    }

    if (holidayDates.includes(formatted)) {
      toast.error("Doctor not available on this date");
      return;
    }

    setSelectedDate(date);
    fetchSlots(doctorId, date);
  };

  const bookSlot = async (slot) => {
    if (slot.isBooked) return;

    const formatted = selectedDate.toISOString().split("T")[0];

    const confirm = window.confirm("Do you want to book this slot?");
    if (!confirm) return;

    await axios.patch(`http://localhost:3000/slots/${slot.id}`, {
      isBooked: true,
    });

    await axios.post("http://localhost:3000/appointments", {
      doctorId,
      sloteId: slot.id,
      date: formatted,
      time: slot.time,
      status: "pending",
      patientId: patient.id,
    });

    toast.success("Appointment Booked Successfully");
    fetchSlots(doctorId, selectedDate);
  };

  return (
    <div className="min-h-screen px-2 py-3 sm:px-4 sm:py-6">
      <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-xl overflow-hidden">
        <div className="bg-[var(--color-primary)] px-4 py-2">
          <h2 className="text-sm sm:text-base font-semibold text-white">
            Book Appointment
          </h2>
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4">
            <label className="text-sm text-gray-600 block mb-1">
              Select Doctor
            </label>
            <select
              className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              value={doctorId}
              onChange={handleDoctorChange}
            >
              <option value="">Choose Doctor</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name}
                </option>
              ))}
            </select>
          </div>

          {doctorId && (
            <div className="mt-4 border border-gray-200 rounded-md p-3">
              <Calendar
                onClickDay={handleDateClick}
                minDate={today}
                className="text-sm"
                tileClassName={({ date }) => {
                  const formatted = date.toISOString().split("T")[0];

                  if (holidayDates.includes(formatted)) return "holiday-tile";

                  if (
                    selectedDate &&
                    date.toDateString() === selectedDate.toDateString()
                  ) {
                    return "selected-tile";
                  }

                  return "";
                }}
              />
            </div>
          )}

          {selectedDate && slots.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Available Slots
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot.id}
                    disabled={slot.isBooked}
                    onClick={() => bookSlot(slot)}
                    className={`px-2 py-1.5 rounded-md text-xs sm:text-sm transition ${
                      slot.isBooked
                        ? "bg-red-500 text-white cursor-not-allowed"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDate && slots.length === 0 && (
            <p className="mt-4 text-gray-500 text-sm">No slots available</p>
          )}
        </div>
      </div>
    </div>
  );
}
