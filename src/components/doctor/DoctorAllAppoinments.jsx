import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorAllAppointments() {
  const doctor = JSON.parse(localStorage.getItem("user"));

  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchName, setSearchName] = useState("");

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const appRes = await axios.get(
      `http://localhost:3000/appointments?doctorId=${doctor.id}`,
    );

    const userRes = await axios.get("http://localhost:3000/users");

    const medicalRes = await axios.get(
      `http://localhost:3000/medicalRecords?doctorId=${doctor.id}`,
    );

    setAppointments(appRes.data);
    setUsers(userRes.data);
    setMedicalRecords(medicalRes.data);
  };

  const getPatientName = (patientId) => {
    const user = users.find((u) => u.id === patientId);
    return user ? user.name : "Loading...";
  };

  const getMedical = (appointmentId) => {
    const record = medicalRecords.find(
      (m) => m.appointmentId === appointmentId,
    );
    return record ? record : null;
  };

  const filteredAppointments = appointments.filter((a) => {
    const patientName = getPatientName(a.patientId).toLowerCase();

    const matchDate = searchDate ? a.date === searchDate : true;
    const matchName = searchName
      ? patientName.includes(searchName.toLowerCase())
      : true;

    return matchDate && matchName;
  });

  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentData = filteredAppointments.slice(indexOfFirst, indexOfLast);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="min-h-screen px-3 py-4 sm:px-6 sm:py-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="bg-[var(--color-primary)] px-4 py-3">
          <h2 className="text-sm sm:text-base font-semibold text-white">
            All Appointments
          </h2>
        </div>

        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search Patient..."
                value={searchName}
                onChange={(e) => {
                  setSearchName(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-gray-300 px-3 py-2 text-xs sm:text-sm rounded-md w-full sm:w-48 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />

              <input
                type="date"
                value={searchDate}
                onChange={(e) => {
                  setSearchDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-gray-300 px-3 py-2 text-xs sm:text-sm rounded-md w-full sm:w-40 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>

            <button
              onClick={() => {
                setSearchDate("");
                setSearchName("");
                setCurrentPage(1);
              }}
              className="bg-[var(--color-primary)] hover:opacity-90 transition text-white px-4 py-2 rounded-md text-xs sm:text-sm"
            >
              Reset
            </button>
          </div>

          <div className="overflow-x-auto rounded-md border">
            <table className="min-w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white text-left">
                  <th className="px-3 py-2">Sr</th>
                  <th className="px-3 py-2">Patient</th>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Time</th>
                  <th className="px-3 py-2">Diagnosis</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>

              <tbody>
                {currentData.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-500">
                      No data found
                    </td>
                  </tr>
                ) : (
                  currentData.map((a, index) => {
                    const medical = getMedical(a.id);

                    return (
                      <tr
                        key={a.id}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="px-3 py-2">{index + 1}</td>
                        <td className="px-3 py-2 font-medium text-gray-700">
                          {getPatientName(a.patientId)}
                        </td>
                        <td className="px-3 py-2">{a.date}</td>
                        <td className="px-3 py-2">{a.time}</td>
                        <td className="px-3 py-2 text-gray-600">
                          {medical ? medical.diagnosis : "Not Available"}
                        </td>
                        <td className="px-3 py-2">
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium
                        ${
                          a.status === "completed"
                            ? "bg-[var(--color-secondary)] text-white"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                          >
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-4 text-xs sm:text-sm">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-md disabled:opacity-40"
              >
                Prev
              </button>

              <span className="text-gray-600">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-md disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
