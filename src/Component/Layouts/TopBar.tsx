import { useNavigate } from "react-router-dom";

export default function TopBar() {
    const navigate = useNavigate();
  return (
    <div className="h-15 bg-[#F7F7FE] border-b border-gray-200 flex items-center justify-between lg:justify-end gap-5 px-6 shadow-sm">
      
      <div className="flex items-center gap-1 text-sm text-gray-700 cursor-pointer  pr-4 lg:border-r-2 border-gray-400">
        Ganesh Electricals
        <i className="fa-solid fa-chevron-down text-xs"></i>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/NewCustomer")} className="bg-blue-600 text-white w-9 h-9 rounded-md flex items-center justify-center hover:bg-blue-700 transition">
          <i className="fa-solid fa-plus"></i>
        </button>

        <i className="fa-regular fa-bell text-gray-600 cursor-pointer hover:text-black"></i>
        <i className="fa-solid fa-gear text-gray-600 cursor-pointer hover:text-black"></i>

        <div className="w-9 h-9 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
}
