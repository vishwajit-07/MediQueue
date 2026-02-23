import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import DiagnosisForm from "./DiagnosisForm";

export default function DoctorDashboard() {
  const doctor = JSON.parse(localStorage.getItem("user"));

  const [todayAppointments, setTodayAppointments] = useState([]);
  const [completedToday, setCompletedToday] = useState([]);
  const [nextAppointment, setNextAppointment] = useState(null);
  const [patientsMap, setPatientsMap] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const today = new Date().toISOString().split("T")[0];

    const res = await axios.get(
      `http://localhost:3000/appointments?doctorId=${doctor.id}`,
    );

    const todayData = res.data
      .filter((a) => a.date === today)
      .sort((a, b) => {
        const t1 = new Date(`1970-01-01T${a.time}`);
        const t2 = new Date(`1970-01-01T${b.time}`);
        return t1 - t2;
      });

    const pending = todayData.filter((a) => a.status !== "completed");
    const completed = todayData.filter((a) => a.status === "completed");

    setTodayAppointments(pending);
    setCompletedToday(completed);
    setNextAppointment(pending.length > 0 ? pending[0] : null);

    const uniqueIds = [...new Set(todayData.map((a) => a.patientId))];

    const usersRes = await axios.get("http://localhost:3000/users");

    const patientData = {};
    usersRes.data.forEach((user) => {
      if (uniqueIds.includes(user.id)) {
        patientData[user.id] = user;
      }
    });

    setPatientsMap(patientData);
  };

  const handleComplete = () => {
    fetchAppointments();
  };

  const chartData = [
    { name: "Pending", value: todayAppointments.length },
    { name: "Completed", value: completedToday.length },
  ];

  const COLORS = ["#1e3a8a", "#14b8a6"];
  return (
    <div className="min-h-screen px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-lg sm:text-xl lg:text-2xl font-semibold text-[var(--color-primary)] mb-4 sm:mb-6">
          Dashboard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="bg-[var(--color-primary)] rounded-t-lg px-3 py-2">
                  <h2 className="text-xs sm:text-sm font-semibold text-white">
                    Pending
                  </h2>
                </div>
                <div className="py-4 flex justify-center">
                  <h3 className="text-lg sm:text-2xl font-bold text-blue-900">
                    {todayAppointments.length}
                  </h3>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border">
                <div className="bg-[var(--color-primary)] rounded-t-lg px-3 py-2">
                  <h2 className="text-xs sm:text-sm font-semibold text-white">
                    Completed
                  </h2>
                </div>
                <div className="py-4 flex justify-center">
                  <h3 className="text-lg sm:text-2xl font-bold text-teal-500">
                    {completedToday.length}
                  </h3>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border">
              <div className="bg-[var(--color-primary)] rounded-t-lg px-3 py-2">
                <h2 className="text-xs sm:text-sm font-semibold text-white">
                  Upcoming Patient
                </h2>
              </div>

              <div className="p-3 sm:p-4 text-center">
                {nextAppointment ? (
                  <>
                    <h3 className="text-sm sm:text-base font-semibold text-blue-900">
                      {patientsMap[nextAppointment.patientId]?.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {nextAppointment.time}
                    </p>
                  </>
                ) : (
                  <p className="text-xs sm:text-sm text-gray-400">
                    No Upcoming Slot
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border">
              <div className="bg-[var(--color-primary)] rounded-t-lg px-3 py-2">
                <h2 className="text-xs sm:text-sm font-semibold text-white">
                  Patient Summary
                </h2>
              </div>

              <div className="p-3 sm:p-4 h-32 sm:h-40 md:h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={30}
                      outerRadius={50}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border flex flex-col h-[350px] sm:h-[450px] lg:h-[520px]">
              <div className="bg-[var(--color-primary)] rounded-t-lg px-3 py-2">
                <h3 className="text-xs sm:text-sm font-semibold text-white">
                  Consultation Panel
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto p-3 sm:p-4">
                <DiagnosisForm
                  doctorId={doctor.id}
                  appointments={todayAppointments}
                  patientsMap={patientsMap}
                  onComplete={handleComplete}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
