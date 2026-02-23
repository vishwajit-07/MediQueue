import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminDashboard from "./components/admin/AdminDashboard";
import DoctorDashboard from "./components/doctor/DoctorDashboard";
import PatientDashboard from "./components/patient/PatientDashboard";
import ManageDoctors from "./components/admin/ManageDoctors";
import "./App.css";
import Login from "./components/authentication/Login";
import Register from "./components/authentication/Register";
import BookAppointment from "./components/patient/BookAppoiment";
import CertificateView from "./components/admin/CertificateView";
import ViewPatients from "./components/admin/ViewPatients";
import DoctorHolidays from "./components/doctor/DoctorHolidays";
import Splash from "./components/splash";
import MyAppointments from "./components/patient/MyAppointments";
import MyPatients from "./components/doctor/MyPatients";
import DoctorAllAppointments from "./components/doctor/DoctorAllAppoinments";
import ForgotPassword from "./components/authentication/ForgotPassword";
import Profile from "./components/Profile";

function Layout() {
  const location = useLocation();

  const hide = ["/"];

  return (
    <>
      {!hide.includes(location.pathname) && <Navbar />}
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot_password" element={<ForgotPassword />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<ManageDoctors />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/patient/book_appoinment" element={<BookAppointment />} />
        <Route path="/certificate/:id" element={<CertificateView />} />
        <Route path="/admin/patients" element={<ViewPatients />} />
        <Route path="/doctor/holidays" element={<DoctorHolidays />} />
        <Route path="/patient/my_appoinments" element={<MyAppointments />} />
        <Route path="/doctor/my_patients" element={<MyPatients />} />
        <Route
          path="/doctor/doctor_appoinments"
          element={<DoctorAllAppointments />}
        />
        <Route path="/doctor/profile" element={<Profile />} />
        <Route path="/patient/profile" element={<Profile />} />
        <Route path="/admin/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
