import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const doctors = await axios.get("http://localhost:3000/users?role=doctor");
    const patients = await axios.get(
      "http://localhost:3000/users?role=patient",
    );
    const appointments = await axios.get("http://localhost:3000/appointments");

    setStats({
      doctors: doctors.data.length,
      patients: patients.data.length,
      appointments: appointments.data.length,
    });
  };

  const chartData = [
    { name: "Doctors", value: stats.doctors, color: "#14b8a6" },
    { name: "Patients", value: stats.patients, color: "#3b82f6" },
    { name: "Appointments", value: stats.appointments, color: "#facc15" },
  ];

  const COLORS = ["#14b8a6", "#3b82f6", "#f97316"];

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-semibold text-center text-blue-900 mb-6">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border text-center">
            <p className="text-xs text-gray-500">Doctors</p>
            <h2 className="text-xl font-bold text-teal-600">{stats.doctors}</h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border text-center">
            <p className="text-xs text-gray-500">Patients</p>
            <h2 className="text-xl font-bold text-blue-600">
              {stats.patients}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border text-center">
            <p className="text-xs text-gray-500">Appointments</p>
            <h2 className="text-xl font-bold text-orange-500">
              {stats.appointments}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow p-4 border">
            <h2 className="text-sm font-semibold mb-3">Overview</h2>

            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border">
            <h2 className="text-sm font-semibold mb-3">Distribution</h2>

            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
