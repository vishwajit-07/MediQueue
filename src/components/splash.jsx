import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import bgImage from "../assets/bg.jpg";

export default function Splash() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      navigate("/login");
    }
  }, [progress, navigate]);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center px-6"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="flex flex-col items-center animate-fadeIn">
        <img
          src={logo}
          alt="logo"
          className="w-36 sm:w-44 md:w-56 lg:w-64 xl:w-72 mb-6 object-contain drop-shadow-md"
        />

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 tracking-wide mb-6">
          <span className="text-blue-900">Medi</span>
          <span className="text-teal-600">Queue</span>
        </h1>

        <div className="w-64 sm:w-72 bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
          <div
            className="bg-teal-600 h-3 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="mt-4 text-sm text-gray-600 font-medium tracking-wide">
          Loading {progress}%
        </p>
      </div>
    </div>
  );
}
