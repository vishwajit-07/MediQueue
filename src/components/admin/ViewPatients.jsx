import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewPatients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  const fetchPatients = async () => {
    const res = await axios.get("http://localhost:3000/users?role=patient");
    setPatients(res.data);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?",
    );
    if (!confirmDelete) return;

    await axios.delete(`http://localhost:3000/users/${id}`);
    fetchPatients();
  };

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.email.toLowerCase().includes(search.toLowerCase()) ||
      patient.contact.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen px-4 sm:px-6 py-4 sm:py-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="bg-[var(--color-primary)] px-5 py-3">
          <h2 className="text-white font-semibold text-base sm:text-lg">
            Patient Management Panel
          </h2>
        </div>

        <div className="flex justify-center align-center px-4 sm:px-6 py-4 border-b">
          <input
            type="text"
            placeholder="Search by name, email, or contact..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-xs sm:text-sm">
            <thead className="bg-[var(--color-primary)] text-white">
              <tr>
                <th className="px-4 py-2 text-left">Sr.No</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Contact</th>
                <th className="px-4 py-2 text-left">Address</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No Patients Found
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient, idx) => (
                  <tr
                    key={patient.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">{patient.name}</td>
                    <td className="px-4 py-2">{patient.email}</td>
                    <td className="px-4 py-2">{patient.contact}</td>
                    <td className="px-4 py-2">{patient.address}</td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(patient.id)}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded-md transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
