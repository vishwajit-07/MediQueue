import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    contact: "",
    role: "patient",
    address: "",
    password: "",
    cpassword: "",
    specialization: "",
    clinic: "",
    certificate: "",
    isVerified: false,
  });

  const getData = (e) => {
    const { name, value, files } = e.target;

    if (name === "certificate") {
      const fileName = files[0]?.name;
      const filePath = `/public/certificates/${fileName}`;
      setData({ ...data, certificate: filePath });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const [nameErr, setNameErr] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [contactErr, setContactErr] = useState("");
  const [addressErr, setAddressErr] = useState("");
  const [extraErr, setExtraErr] = useState("");
  const [specializationErr, setSpecializationErr] = useState("");
  const [clinicErr, setClinicErr] = useState("");

  const navigate = useNavigate();

  const validate = () => {
    let error = true;

    if (data.name === "" || /^[A-Za-z ]{3,}$/.test(data.name) === false) {
      setNameErr("Please enter valid name");
      error = false;
    } else setNameErr("");

    if (
      data.email === "" ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) === false
    ) {
      setEmailErr("Please enter valid email id");
      error = false;
    } else setEmailErr("");

    if (data.contact === "" || /^[6-9]\d{9}$/.test(data.contact) === false) {
      setContactErr("Please enter valid contact number");
      error = false;
    } else setContactErr("");

    if (
      data.address === "" ||
      /^[A-Za-z0-9\s,.'-]{5,}$/.test(data.address) === false
    ) {
      setAddressErr("Please enter valid address");
      error = false;
    } else setAddressErr("");

    if (
      data.password === "" ||
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(data.password) === false
    ) {
      setPasswordErr("Password must contain uppercase, lowercase and number");
      error = false;
    } else setPasswordErr("");

    if (data.cpassword === "") {
      setPasswordErr("Please confirm password");
      error = false;
    } else if (data.password !== data.cpassword) {
      setPasswordErr("Password and Confirm password not matching");
      error = false;
    }

    if (data.role === "doctor") {
      if (
        data.specialization === "" ||
        /^[A-Za-z ]{3,}$/.test(data.specialization) === false
      ) {
        setSpecializationErr("Please enter valid specialization");
        error = false;
      } else setSpecializationErr("");

      if (
        data.clinic === "" ||
        /^[A-Za-z0-9\s]{3,}$/.test(data.clinic) === false
      ) {
        setClinicErr("Please enter valid clinic name");
        error = false;
      } else setClinicErr("");

      if (data.certificate === "") {
        setExtraErr("Please upload certificate");
        error = false;
      } else setExtraErr("");
    }

    return error;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const finalData =
      data.role === "doctor" ? { ...data, isVerified: false } : data;

    await axios.post("http://localhost:3000/users", finalData);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-gray-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-800 text-center mb-2">
          Create Account
        </h2>

        <p className="text-xs text-teal-600 sm:text-sm text-gray-500 text-center mb-5">
          Join MediQueue to manage smarter appointments
        </p>

        <select
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg transition text-sm"
          name="role"
          value={data.role}
          onChange={getData}
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

        <input
          placeholder="Full Name"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="name"
          value={data.name}
          onChange={getData}
        />
        {nameErr && <p className="text-red-500 text-xs mt-1">{nameErr}</p>}

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="email"
          value={data.email}
          onChange={getData}
        />
        {emailErr && <p className="text-red-500 text-xs mt-1">{emailErr}</p>}

        {data.role === "doctor" && (
          <>
            <input
              placeholder="Specialization"
              className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
              name="specialization"
              value={data.specialization}
              onChange={getData}
            />
            {specializationErr && (
              <p className="text-red-500 text-xs mt-1">{specializationErr}</p>
            )}

            <input
              placeholder="Clinic Name"
              className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
              name="clinic"
              value={data.clinic}
              onChange={getData}
            />
            {clinicErr && (
              <p className="text-red-500 text-xs mt-1">{clinicErr}</p>
            )}

            <input
              type="file"
              className="w-full border border-gray-300 px-3 py-2 rounded-lg mt-3 text-sm"
              name="certificate"
              onChange={getData}
            />
            {extraErr && (
              <p className="text-red-500 text-xs mt-1">{extraErr}</p>
            )}
          </>
        )}

        <input
          type="tel"
          placeholder="Contact Number"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="contact"
          value={data.contact}
          onChange={getData}
        />
        {contactErr && (
          <p className="text-red-500 text-xs mt-1">{contactErr}</p>
        )}

        <input
          placeholder="Address"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="address"
          value={data.address}
          onChange={getData}
        />
        {addressErr && (
          <p className="text-red-500 text-xs mt-1">{addressErr}</p>
        )}

        <input
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="password"
          value={data.password}
          onChange={getData}
        />
        {passwordErr && (
          <p className="text-red-500 text-xs mt-1">{passwordErr}</p>
        )}

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none px-3 py-2 rounded-lg mt-3 transition text-sm"
          name="cpassword"
          value={data.cpassword}
          onChange={getData}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg mt-5 font-medium transition duration-200 shadow text-sm"
        >
          Create Account
        </button>

        <p className="text-center mt-5 text-xs text-gray-600">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="text-teal-600 hover:text-teal-700 font-medium"
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
}
