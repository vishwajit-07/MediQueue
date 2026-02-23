import { useEffect, useState } from "react";
import axios from "axios";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import toast from "react-hot-toast";
import DoctorSlots from "../../components/doctor/DoctorSlots";
import DoctorDeleteSlots from "./DoctorDeleteSlots";

export default function DoctorHolidays() {
  const today = new Date();

  const [selectedDates, setSelectedDates] = useState([]);
  const [savedHolidays, setSavedHolidays] = useState([]);
  const [slotMode, setSlotMode] = useState(false);

  const doctor = JSON.parse(localStorage.getItem("user"));

  const fetchHolidays = async () => {
    const res = await axios.get(
      `http://localhost:3000/holidays?doctorId=${doctor.id}`,
    );
    setSavedHolidays(res.data);
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const handleDateClick = async (date) => {
    const formatted = date.toLocaleDateString("en-CA");

    const existingHoliday = savedHolidays.find((h) => h.date === formatted);

    if (existingHoliday) {
      await axios.delete(
        `http://localhost:3000/holidays/${existingHoliday.id}`,
      );

      toast.success("Holiday Removed");
      fetchHolidays();

      setSelectedDates((prev) => prev.filter((d) => d !== formatted));

      return;
    }

    setSelectedDates((prev) =>
      prev.includes(formatted)
        ? prev.filter((d) => d !== formatted)
        : [...prev, formatted],
    );
  };

  const markMultipleHolidays = async () => {
    if (selectedDates.length === 0) {
      toast.error("Select at least one date");
      return;
    }

    for (let date of selectedDates) {
      if (!savedHolidays.find((h) => h.date === date)) {
        await axios.post("http://localhost:3000/holidays", {
          doctorId: doctor.id,
          date,
        });
      }
    }

    toast.success("Holidays Marked");
    setSelectedDates([]);
    fetchHolidays();
  };

  const holidayDates = savedHolidays.map((h) => h.date);

  return (
    <div className="min-h-screen px-6 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[var(--color-primary)] rounded-t-xl px-5 py-3">
          <h2 className="text-white font-semibold text-lg">
            Holidays & Slot Management
          </h2>
          <p className="text-xs text-white/80">
            Manage doctor availability and appointment slots
          </p>
        </div>

        <div className="bg-white rounded-b-xl shadow-sm p-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="bg-[var(--color-primary)] px-4 py-2">
                <h3 className="text-sm font-semibold text-white">
                  Select Dates
                </h3>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-center">
                  <Calendar
                    onClickDay={handleDateClick}
                    minDate={today}
                    className="w-full"
                    tileClassName={({ date }) => {
                      const formatted = date.toLocaleDateString("en-CA");

                      if (holidayDates.includes(formatted))
                        return "holiday-tile";
                      if (selectedDates.includes(formatted))
                        return "selected-tile";
                      return "";
                    }}
                  />
                </div>

                {selectedDates.length > 0 && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={markMultipleHolidays}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Mark Holiday
                    </button>

                    <button
                      type="button"
                      onClick={() => setSlotMode(true)}
                      className="bg-[var(--color-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Create Slots
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-[var(--color-primary)] px-4 py-2">
                  <h3 className="text-sm font-semibold text-white">
                    Generate Slots
                  </h3>
                </div>

                <div className="p-5">
                  {selectedDates.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      Please select a date from the calendar above
                    </p>
                  ) : !slotMode ? (
                    <p className="text-sm text-gray-500">
                      Click "Create Slots" to generate slots
                    </p>
                  ) : (
                    <DoctorSlots
                      doctorId={doctor.id}
                      holidayDates={holidayDates}
                      selectedDatesForSlots={selectedDates}
                      slotMode={slotMode}
                    />
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-[var(--color-primary)] px-4 py-2">
                  <h3 className="text-sm font-semibold text-white">
                    Delete Existing Slots
                  </h3>
                </div>

                <div className="p-5">
                  <DoctorDeleteSlots doctorId={doctor.id} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
