import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import avatar from "../../assets/avatar.jpeg";
export default function DiagnosisForm({
  doctorId,
  appointments,
  patientsMap,
  onComplete,
}) {
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [medicines, setMedicines] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async () => {
    if (!diagnosis) {
      toast.error("Diagnosis required");
      return;
    }

    await axios.post("http://localhost:3000/medicalRecords", {
      doctorId,
      patientId: currentAppointment.patientId,
      appointmentId: currentAppointment.id,
      diagnosis,
      medicines,
      notes,
      createdAt: new Date().toISOString(),
    });

    await axios.patch(
      `http://localhost:3000/appointments/${currentAppointment.id}`,
      { status: "completed" },
    );

    toast.success("Consultation Completed");

    setCurrentAppointment(null);
    setDiagnosis("");
    setMedicines("");
    setNotes("");
    onComplete();
  };

  return (
    <div className="space-y-4 text-sm">
      <div>
        <h3 className="text-sm font-semibold text-[var(--color-dark)] mb-3">
          Pending Appointments : {appointments.length}
        </h3>

        <div className="overflow-x-auto">
          {appointments.length === 0 ? (
            <p className="text-xs text-[var(--color-graytext)]">
              No pending appointments
            </p>
          ) : (
            <div className="flex gap-3 min-w-max pb-2">
              {appointments.map((a) => {
                const patient = patientsMap[a.patientId];

                return (
                  <div
                    key={a.id}
                    className={`flex-shrink-0
                  w-[80%] sm:w-[45%] md:w-[28%] lg:w-[22%]
                  bg-[var(--color-light)]
                  rounded-xl px-1 py-1 m-0.5
                  border border-gray-100
                  shadow-sm transition-all duration-200
                  ${
                    currentAppointment?.id === a.id
                      ? "ring-1 ring-[var(--color-primary)] bg-blue-50"
                      : "hover:bg-gray-50"
                  }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <img
                          src={patient?.profileImage || avatar}
                          alt="Patient"
                          className="w-10 h-10 rounded-full object-cover border border-gray-200"
                        />

                        <div>
                          <p className="font-medium text-xs text-[var(--color-dark)] truncate">
                            {patient?.name || "Loading..."}
                          </p>
                          <p className="text-[10px] text-[var(--color-graytext)]">
                            {a.time}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setCurrentAppointment(a)}
                        className="bg-[var(--color-primary)]
                      hover:bg-blue-900 text-white
                      px-3 py-1 rounded-md text-xs transition"
                      >
                        Start
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {currentAppointment && (
        <div className="mt-4 bg-[var(--color-light)] rounded-xl p-4 border border-gray-100 shadow-sm">
          <p className="text-[10px] text-[var(--color-graytext)] mb-3">
            {currentAppointment.date} | {currentAppointment.time}
          </p>

          <input
            type="text"
            placeholder="Diagnosis"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            className="w-full bg-white border border-gray-200
          rounded-md px-2 py-1.5 mb-2 text-xs
          focus:outline-none focus:ring-1
          focus:ring-[var(--color-primary)]"
          />

          <textarea
            placeholder="Medicines"
            value={medicines}
            onChange={(e) => setMedicines(e.target.value)}
            className="w-full bg-white border border-gray-200
          rounded-md px-2 py-1.5 mb-2 text-xs
          focus:outline-none focus:ring-1
          focus:ring-[var(--color-primary)]"
          />

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-white border border-gray-200
          rounded-md px-2 py-1.5 mb-3 text-xs
          focus:outline-none focus:ring-1
          focus:ring-[var(--color-primary)]"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-[var(--color-secondary)]
          hover:bg-teal-600 text-white
          py-2 rounded-md text-xs font-medium transition"
          >
            Complete
          </button>
        </div>
      )}
    </div>
  );
}
