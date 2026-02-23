import { useEffect, useState } from "react";
import axios from "axios";

export default function MyPatients() {
  const doctor = JSON.parse(localStorage.getItem("user"));

  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const res = await axios.get(
      `http://localhost:3000/appointments?doctorId=${doctor.id}`,
    );

    const uniquePatientIds = [...new Set(res.data.map((a) => a.patientId))];

    const usersRes = await axios.get("http://localhost:3000/users");

    const filtered = usersRes.data.filter(
      (u) => u.role === "patient" && uniquePatientIds.includes(u.id),
    );

    setPatients(filtered);
  };

  const selectPatient = async (patient) => {
    setSelectedPatient(patient);

    const recordRes = await axios.get(
      `http://localhost:3000/medicalRecords?doctorId=${doctor.id}&patientId=${patient.id}`,
    );

    setMedicalRecords(recordRes.data);
  };

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen px-2 sm:px-3 py-3">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
        <div className="bg-[var(--color-primary)] px-4 py-2">
          <h2 className="text-sm sm:text-base font-semibold text-white">
            My Patients
          </h2>
        </div>

        <div className="p-3">
          <div className="mb-3">
            <input
              type="text"
              placeholder="Search patient..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200
              px-2 py-1.5 rounded text-xs
              focus:outline-none focus:ring-1
              focus:ring-[var(--color-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-[var(--color-light)] border border-gray-200 rounded-md p-2">
              <h3 className="text-xs font-semibold text-[var(--color-dark)] mb-2">
                Patients
              </h3>

              {filteredPatients.length === 0 ? (
                <p className="text-[11px] text-[var(--color-graytext)]">
                  No patients found
                </p>
              ) : (
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {filteredPatients.map((patient, idx) => (
                    <button
                      key={patient.id}
                      onClick={() => selectPatient(patient)}
                      className={`w-full text-left px-2 py-1.5 rounded text-xs transition
                      ${
                        selectedPatient?.id === patient.id
                          ? "bg-[var(--color-primary)] text-white"
                          : "bg-white hover:bg-gray-100 text-[var(--color-dark)]"
                      }`}
                    >
                      {idx + 1}. {patient.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-2 bg-[var(--color-light)] border border-gray-200 rounded-md p-2">
              {selectedPatient ? (
                <>
                  <h3 className="text-xs font-semibold text-[var(--color-dark)] mb-2">
                    History -{" "}
                    <span className="text-[var(--color-primary)]">
                      {selectedPatient.name}
                    </span>
                  </h3>

                  {medicalRecords.length === 0 ? (
                    <p className="text-[11px] text-[var(--color-graytext)]">
                      No medical records
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {medicalRecords.map((record) => (
                        <div
                          key={record.id}
                          className="bg-white border-l-2 border-[var(--color-secondary)]
                          p-2 rounded text-xs shadow-sm"
                        >
                          <p className="text-[10px] text-[var(--color-graytext)] mb-1">
                            {new Date(record.createdAt).toLocaleDateString(
                              "en-IN",
                            )}{" "}
                            |{" "}
                            {new Date(record.createdAt).toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </p>

                          <p>
                            <span className="font-medium">Diagnosis:</span>{" "}
                            {record.diagnosis}
                          </p>

                          <p>
                            <span className="font-medium">Medicines:</span>{" "}
                            {record.medicines}
                          </p>

                          <p>
                            <span className="font-medium">Notes:</span>{" "}
                            {record.notes}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <p className="text-xs text-[var(--color-graytext)]">
                  Select a patient
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
