import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();

  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
  const loadImage = () => {
    const savedImage = localStorage.getItem("profileImage");
    setProfileImage(savedImage);
  };

  loadImage();

  window.addEventListener("storage", loadImage);

  return () => {
    window.removeEventListener("storage", loadImage);
  };
}, []);

  
  return (
    <div className="h-15 bg-[#F7F7FE] border-b border-gray-200 flex items-center justify-between lg:justify-end gap-5 px-6 shadow-sm">
      <div className="flex items-center gap-1 text-sm text-gray-700 cursor-pointer  pr-4 lg:border-r-2 border-gray-400">
        Ganesh Electricals
        <i className="fa-solid fa-chevron-down text-xs"></i>
      </div>

      <div className="flex items-center gap-4">
        <button className="bg-blue-600 text-white w-9 h-9 rounded-md flex items-center justify-center hover:bg-blue-700 transition">
          <i className="fa-solid fa-plus"></i>
        </button>

        <i className="fa-regular fa-bell text-gray-600 cursor-pointer hover:text-black"></i>
        <i className="fa-solid fa-gear text-gray-600 cursor-pointer hover:text-black"></i>

        <div
          onClick={() => navigate("/profile")}
          className="w-9 h-9 rounded-full overflow-hidden bg-gray-300 cursor-pointer flex items-center justify-center"
        >
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <i className="fa-solid fa-user text-gray-500 text-sm"></i>
          )}
        </div>
      </div>
    </div>
  );
}
