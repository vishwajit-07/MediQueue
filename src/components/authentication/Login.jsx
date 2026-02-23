import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import axios from "axios";
export default function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [emailErr, setEmailErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [serverErr, setServerErr] = useState("");

  const navigate = useNavigate();

  const getData = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const validate = () => {
    let valid = true;

    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setEmailErr("Please enter valid email");
      valid = false;
    } else {
      setEmailErr("");
    }

    if (!data.password.trim()) {
      setPasswordErr("Password is required");
      valid = false;
    } else {
      setPasswordErr("");
    }

    return valid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${data.email}`,
      );

      if (res.data.length === 0) {
        setServerErr("User not found");
        return;
      }

      const user = res.data[0];

      if (user.password !== data.password) {
        setServerErr("Incorrect password");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "doctor") {
        if (user.isVerified === false) {
          setServerErr("Doctor not verified by admin yet");
          return;
        }
        navigate("/doctor");
      } else if (user.role === "patient") {
        navigate("/patient");
      } else if (user.role === "admin") {
        navigate("/admin");
      }
    } catch (error) {
      setServerErr("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-gray-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-800 text-center mb-2">
          Welcome Back
        </h2>

        <p className="text-xs text-teal-600 sm:text-sm text-gray-500 text-center mb-5">
          Login to manage your appointments
        </p>

        {serverErr && (
          <p className="text-red-500 text-xs text-center mb-3">{serverErr}</p>
        )}

        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={data.email}
          onChange={getData}
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg transition text-sm"
        />
        {emailErr && <p className="text-red-500 text-xs mt-1">{emailErr}</p>}

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={data.password}
          onChange={getData}
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
        />
        {passwordErr && (
          <p className="text-red-500 text-xs mt-1">{passwordErr}</p>
        )}

        <p className="text-right text-xs mt-2">
          <NavLink
            to="/forgot_password"
            className="text-teal-600 hover:text-teal-700"
          >
            Forgot Password?
          </NavLink>
        </p>

        <button
          onClick={handleLogin}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg mt-5 font-medium transition duration-200 shadow text-sm"
        >
          Login
        </button>

        <p className="text-center mt-5 text-xs text-gray-600">
          Don’t have an account?{" "}
          <NavLink
            to="/register"
            className="text-teal-600 hover:text-teal-700 font-medium"
          >
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
}
