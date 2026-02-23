import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [cNewPassword, setCNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [err, setErr] = useState("");

  const navigate = useNavigate();

  const checkEmail = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/users?email=${email}`);

      if (res.data.length === 0) {
        setMessage("User not found");
      } else {
        setShowReset(true);
        setMessage("");
      }
    } catch (err) {
      setMessage("Something went wrong");
    }
  };

  const resetPassword = async () => {
    if (newPassword !== cNewPassword) {
      setErr("Password & Confirmed password not matching!");
      return;
    } else {
      setErr("");
    }
    try {
      const res = await axios.get(`http://localhost:3000/users?email=${email}`);

      const user = res.data[0];

      await axios.patch(`http://localhost:3000/users/${user.id}`, {
        password: newPassword,
        cpassword: cNewPassword,
      });

      toast.success("Password updated successfully");
      navigate("/login");
    } catch (err) {
      setMessage("Error resetting password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-80">
        <h2 className="text-lg font-bold text-center mb-4">Forgot Password</h2>

        {message && (
          <p className="text-red-500 text-xs text-center mb-3">{message}</p>
        )}

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 mb-2 rounded-lg transition text-sm"
        />

        {!showReset ? (
          <button
            onClick={checkEmail}
            className="w-full bg-teal-600 text-white py-2 rounded text-sm"
          >
            Verify Email
          </button>
        ) : (
          <>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 mb-2 rounded-lg transition text-sm"
            />
            <input
              type="password"
              placeholder="Enter confirmed password"
              value={cNewPassword}
              onChange={(e) => setCNewPassword(e.target.value)}
              className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 mb-2 rounded-lg transition text-sm"
            />
            <p className="text-red-500 text-xs mb-2 ">{err ? err : null}</p>

            <button
              onClick={resetPassword}
              className="w-full bg-teal-600 text-white py-2 rounded text-sm"
            >
              Reset Password
            </button>
          </>
        )}
      </div>
    </div>
  );
}
