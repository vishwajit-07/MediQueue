import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";
import avatar from "../assets/avatar.jpeg";
export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsOpen(false);
    navigate("/login");
  };

  const linkStyle = "block py-2 text-slate-800 hover:text-teal-600 transition";

  return (
    <nav className="sticky top-0 w-full backdrop-blur-md bg-teal-50/70 border-b border-teal-100 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} className="h-10 sm:h-12 w-auto" alt="logo" />
          <span className="text-lg sm:text-xl font-bold">
            <span className="text-blue-900">Medi</span>
            <span className="text-teal-600">Queue</span>
          </span>
        </div>

        <div className="hidden md:flex gap-6 text-sm font-medium items-center">
          {role === "admin" && (
            <>
              <NavLink className={linkStyle} to="/admin">
                Dashboard
              </NavLink>
              <NavLink className={linkStyle} to="/admin/doctors">
                Doctors
              </NavLink>
              <NavLink className={linkStyle} to="/admin/patients">
                Patients
              </NavLink>
            </>
          )}

          {role === "doctor" && (
            <>
              <NavLink className={linkStyle} to="/doctor">
                Dashboard
              </NavLink>
              <NavLink className={linkStyle} to="/doctor/my_patients">
                My Patients
              </NavLink>
              <NavLink className={linkStyle} to="/doctor/doctor_appoinments">
                Appointments
              </NavLink>
              <NavLink className={linkStyle} to="/doctor/holidays">
                Holidays
              </NavLink>
            </>
          )}

          {role === "patient" && (
            <>
              <NavLink className={linkStyle} to="/patient">
                Dashboard
              </NavLink>
              <NavLink className={linkStyle} to="/patient/book_appoinment">
                Book Appointment
              </NavLink>
              <NavLink className={linkStyle} to="/patient/my_appoinments">
                My Appointments
              </NavLink>
            </>
          )}

          {!role && (
            <>
              <NavLink
                to="/login"
                className="bg-yellow-200 hover:bg-yellow-400 px-4 py-1.5 rounded-lg shadow-sm"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="bg-yellow-200 hover:bg-yellow-400 px-4 py-1.5 rounded-lg shadow-sm"
              >
                Register
              </NavLink>
            </>
          )}

          {role && (
            <div className="relative">
              <img
                src={user?.profileImage || avatar}
                alt="profile"
                onClick={() => setProfileOpen(!profileOpen)}
                className="h-10 w-10 rounded-full object-cover border-2 border-teal-500 cursor-pointer"
              />

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-40 bg-white shadow-lg rounded-lg border z-50">
                  <NavLink
                    to={`/${role}/profile`}
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-100 rounded-t-lg"
                  >
                    My Profile
                  </NavLink>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 rounded-b-lg"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-slate-800"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2 text-sm font-medium shadow-md">
          {role === "admin" && (
            <>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/admin"
              >
                Dashboard
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/admin/doctors"
              >
                Doctors
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/admin/patients"
              >
                Patients
              </NavLink>
            </>
          )}

          {role === "doctor" && (
            <>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/doctor"
              >
                Dashboard
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/doctor/my_patients"
              >
                My Patients
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/doctor/doctor_appoinments"
              >
                Appointments
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/doctor/holidays"
              >
                Holidays
              </NavLink>
            </>
          )}

          {role === "patient" && (
            <>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/patient"
              >
                Dashboard
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/patient/book_appoinment"
              >
                Book Appointment
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/patient/my_appoinments"
              >
                My Appointments
              </NavLink>
            </>
          )}

          {!role && (
            <>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/login"
              >
                Login
              </NavLink>
              <NavLink
                onClick={() => setIsOpen(false)}
                className={linkStyle}
                to="/register"
              >
                Register
              </NavLink>
            </>
          )}

          {role && (
            <>
              <NavLink
                onClick={() => {
                  setIsOpen(false);
                }}
                to={`/${role}/profile`}
                className="block"
              >
                My Profile
              </NavLink>

              <button onClick={handleLogout} className="w-full text-left">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
