import { useState } from "react";
import axios from "axios";
import avatar from "../assets/avatar.jpeg";
function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    ...user,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, profileImage: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      name: formData.name || user.name,
      contact: formData.contact || user.contact,
      address: formData.address || user.address,
      profileImage: formData.profileImage || user.profileImage,
      password: formData.newPassword ? formData.newPassword : user.password,
      cpassword: formData.newPassword ? formData.newPassword : user.password,
    };

    try {
      const res = await axios.patch(
        `http://localhost:3000/users/${user.id}`,
        updatedUser,
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Profile Updated Successfully");
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white p-5 sm:p-6 rounded-xl shadow-md"
      >
        <div className="flex flex-col items-center mb-5">
          <img
            src={formData.profileImage || avatar}
            alt="profile"
            className="h-20 w-20 rounded-full object-cover border-2 border-teal-500"
          />

          <label className="mt-3">
            <span className="cursor-pointer bg-teal-600 hover:bg-teal-700 text-white text-sm px-4 py-1.5 rounded-md transition">
              Update Image
            </span>
            <input
              type="file"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            name="name"
            placeholder="Name"
            value={formData.name || ""}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded"
          />

          <input
            name="contact"
            placeholder="Contact"
            value={formData.contact || ""}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded"
          />

          <input
            name="address"
            placeholder="Address"
            value={formData.address || ""}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded sm:col-span-2"
          />
        </div>

        <hr className="my-5" />

        <h3 className="font-semibold text-base mb-3 text-gray-700">
          Change Password
        </h3>

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={formData.currentPassword}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded"
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border p-2 text-sm rounded sm:col-span-2"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-5 bg-teal-600 hover:bg-teal-700 text-white text-sm py-2 rounded-md transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default Profile;
