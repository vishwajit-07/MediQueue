import { useState } from "react";
import axios from "axios";

export default function DoctorDeleteSlots({ doctorId }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);

  const fetchSlots = async () => {
    if (!selectedDate) return;

    const res = await axios.get(
      `http://localhost:3000/slots?doctorId=${doctorId}&date=${selectedDate}`,
    );

    setSlots(res.data);
  };

  const deleteSlot = async (slotId) => {
    await axios.delete(`http://localhost:3000/slots/${slotId}`);

    setSlots(slots.filter((slot) => slot.id !== slotId));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-md text-sm w-full sm:w-auto"
        />

        <button
          type="button"
          onClick={fetchSlots}
          className="bg-[var(--color-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md text-sm"
        >
          Fetch Slots
        </button>
      </div>

      {slots.length === 0 ? (
        <p className="text-sm text-gray-500">No slots found</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {slots.map((slot) => (
            <div
              key={slot.id}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-md text-sm"
            >
              <span className="text-gray-700">{slot.time}</span>

              <button
                type="button"
                onClick={() => deleteSlot(slot.id)}
                className="text-red-500 hover:text-red-600 text-xs"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
