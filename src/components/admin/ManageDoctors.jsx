import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

export default function AdminVerifyDoctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }

    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const res = await axios.get("http://localhost:3000/users?role=doctor");
    setDoctors(res.data);
  };

  const handleApprove = async (id) => {
    const confirmApprove = window.confirm(
      "Are you sure you want to approve this doctor?",
    );

    if (!confirmApprove) return;

    await axios.patch(`http://localhost:3000/users/${id}`, {
      isVerified: true,
    });

    fetchDoctors();
  };

  const handleReject = async (id) => {
    const confirmReject = window.confirm(
      "Are you sure you want to reject this doctor?",
    );

    if (!confirmReject) return;

    await axios.delete(`http://localhost:3000/users/${id}`);

    fetchDoctors();
  };
  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.email.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase()) ||
      doc.clinic.toLowerCase().includes(search.toLowerCase()) ||
      doc.contact.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen px-4 sm:px-6 py-4 sm:py-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="bg-[var(--color-primary)] px-5 py-3">
          <h2 className="text-white font-semibold text-base sm:text-lg">
            Doctor Verification Panel
          </h2>
        </div>

        <div className="px-4 flex justify-center align-center sm:px-6 py-4 border-b">
          <input
            type="text"
            placeholder="Search by name, email, specialization, clinic..."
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
                <th className="px-4 py-2 text-left">Specialization</th>
                <th className="px-4 py-2 text-left">Clinic</th>
                <th className="px-4 py-2 text-left">Contact</th>
                <th className="px-4 py-2 text-left">Address</th>
                <th className="px-4 py-2 text-left">Certificate</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDoctors.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center py-6 text-gray-500">
                    No Doctors Found
                  </td>
                </tr>
              ) : (
                filteredDoctors.map((doc, idx) => (
                  <tr
                    key={doc.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">{doc.name}</td>
                    <td className="px-4 py-2">{doc.email}</td>
                    <td className="px-4 py-2">{doc.specialization}</td>
                    <td className="px-4 py-2">{doc.clinic}</td>
                    <td className="px-4 py-2">{doc.contact}</td>
                    <td className="px-4 py-2">{doc.address}</td>

                    <td className="px-4 py-2">
                      <NavLink
                        to={`/certificate/${doc.id}`}
                        className="text-blue-600 hover:underline text-xs sm:text-sm"
                      >
                        View Certificate
                      </NavLink>
                    </td>

                    <td className="px-4 py-2">
                      {doc.isVerified ? (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-md">
                          Verified
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-md">
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-2">
                      {!doc.isVerified && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleApprove(doc.id)}
                            className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded-md transition"
                          >
                            Approve
                          </button>

                          <button
                            type="button"
                            onClick={() => handleReject(doc.id)}
                            className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-md transition"
                          >
                            Reject
                          </button>
                        </div>
                      )}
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
