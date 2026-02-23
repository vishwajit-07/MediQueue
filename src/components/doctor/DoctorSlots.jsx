import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function DoctorSlots({
  doctorId,
  holidayDates,
  selectedDatesForSlots,
  slotMode,
}) {
  if (!slotMode) return null;
  const [slotDate, setSlotDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [duration, setDuration] = useState(30);
  const [generatedSlots, setGeneratedSlots] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const generateSlots = () => {
    if (!startTime || !endTime) {
      toast.error("Fill all fields");
      return;
    }

    if (selectedDatesForSlots.length === 0) {
      toast.error("Select dates from calendar");
      return;
    }

    let start = new Date(`2000-01-01T${startTime}`);
    let end = new Date(`2000-01-01T${endTime}`);

    if (start >= end) {
      toast.error("End time must be after start time");
      return;
    }

    let slots = [];

    while (start < end) {
      let timeString = start.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      slots.push(timeString);
      start = new Date(start.getTime() + duration * 60000);
    }

    setGeneratedSlots(slots);
  };

  const toggleSlot = (time) => {
    if (selectedSlots.includes(time)) {
      setSelectedSlots(selectedSlots.filter((t) => t !== time));
    } else {
      setSelectedSlots([...selectedSlots, time]);
    }
  };

  const handleSelectAll = () => {
    if (selectedSlots.length === generatedSlots.length) {
      setSelectedSlots([]);
    } else {
      setSelectedSlots(generatedSlots);
    }
  };

  const saveSlots = async () => {
    if (selectedDatesForSlots.length === 0) {
      toast.error("No dates selected");
      return;
    }

    if (selectedSlots.length === 0) {
      toast.error("Select at least one slot");
      return;
    }

    for (let date of selectedDatesForSlots) {
      if (holidayDates.includes(date)) {
        toast.error(`${date} is holiday`);
        continue;
      }

      for (let time of selectedSlots) {
        await axios.post("http://localhost:3000/slots", {
          doctorId,
          date,
          time,
          isBooked: false,
        });
      }
    }
    toast.success("Slots Created Successfully");

    setGeneratedSlots([]);
    setSelectedSlots([]);
  };
  return (
    <div className="bg-white rounded-lg p-4 w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="flex flex-col">
          <h3 className="text-xs font-medium mb-1 text-gray-600">Date</h3>
          <div className="flex flex-col">
            <h3 className="text-xs font-medium mb-2 text-gray-600">
              Selected Dates
            </h3>

            {selectedDatesForSlots.length === 0 ? (
              <p className="text-xs text-gray-400">No date selected</p>
            ) : (
              <div className="flex flex-wrap gap-2 max-h-20 overflow-y-auto pr-1">
                {selectedDatesForSlots.map((date) => (
                  <span
                    key={date}
                    className="bg-blue-100 text-blue-700 text-[11px] px-2.5 py-1 rounded-md whitespace-nowrap"
                  >
                    {new Date(date).toLocaleDateString()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-xs font-medium mb-1 text-gray-600">Start Time</h3>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="border rounded-md px-3 py-2 w-full focus:ring-1 focus:ring-blue-300 outline-none"
          />
        </div>

        <div className="flex flex-col">
          <h3 className="text-xs font-medium mb-1 text-gray-600">End Time</h3>
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="border rounded-md px-3 py-2 w-full focus:ring-1 focus:ring-blue-300 outline-none"
          />
        </div>

        <div className="flex flex-col">
          <h3 className="text-xs font-medium mb-1 text-gray-600">
            Slot Duration
          </h3>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="border rounded-md px-3 py-2 w-full focus:ring-1 focus:ring-blue-300 outline-none"
          >
            <option value={15}>15 Min</option>
            <option value={30}>30 Min</option>
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={generateSlots}
        className="mt-4 w-full bg-[var(--color-primary)] hover:opacity-90 text-white py-2 rounded-md text-sm transition"
      >
        Generate Slots
      </button>

      {generatedSlots.length > 0 && (
        <div className="mt-5">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-xs font-medium text-gray-600">Select Slots</h4>

            <button
              type="button"
              onClick={handleSelectAll}
              className="text-xs text-blue-600 hover:underline"
            >
              {selectedSlots.length === generatedSlots.length
                ? "Deselect All"
                : "Select All"}
            </button>
          </div>

          {/* 4 per row mobile, 8 per row desktop */}
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
            {generatedSlots.map((time, index) => (
              <button
                type="button"
                key={index}
                onClick={() => toggleSlot(time)}
                className={`py-1.5 rounded-md text-xs font-medium transition ${
                  selectedSlots.includes(time)
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {time}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={saveSlots}
            className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md text-sm transition"
          >
            Save Selected Slots
          </button>
        </div>
      )}
    </div>
  );
}
