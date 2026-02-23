"use client";

import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import { useState } from "react";


export default function ReportsPage() {
    const [openModal, setOpenModal] = useState(false);

  const categories = [
    "Business Overview",
    "Sales",
    "Payment Received",
    "Recurring Invoices",
    "Payables",
    "Banking",
  ];

  return (
     <div className="flex h-screen overflow-hidden bg-gray-100">
    
          
            <Sidebar />
          
    
          <div className="flex-1 flex flex-col overflow-hidden">
            <TopBar />
    <div className="mt-3 pl-3 pr-3 bg-gray-100">
      <div className="bg-white rounded-lg shadow border border-gray-300 p-6">
        
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span>All Reports</span>
            <i className="fa-solid fa-chevron-down text-sm"></i>
          </div>

          <div className="flex items-center gap-3">
            <button
  onClick={() => setOpenModal(true)}
  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
>
  <i className="fa-solid fa-plus"></i>
  Create Custom Report
</button>

            <button className="p-2 bg-gray-200 rounded-md hover:bg-gray-300">
              <i className="fa-solid fa-ellipsis"></i>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full">
            <i className="fa-solid fa-magnifying-glass text-gray-500 mr-2"></i>
            <input
              type="text"
              placeholder="Search Report"
              className="outline-none w-full"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
         <div className="w-full lg:w-72 bg-gray-50 border border-gray-300 rounded-md p-5">
            <h3 className="font-semibold mb-4">Report Category</h3>

            <ul className="space-y-3 text-gray-700">
              {categories.map((category, index) => (
                <li key={index} className="cursor-pointer hover:text-blue-600">
                  - {category}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 border border-gray-300 rounded-md bg-gray-50 min-h-[350px]"></div>
        </div>
      </div>
      {openModal && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    
    <div className="bg-white w-[95%] sm:w-full max-w-xl rounded-lg shadow-lg">
      
      <div className="flex flex-row justify-between items-center gap-4 mb-6">
  <h2 className="text-lg sm:text-xl font-semibold text-center p-6 pb-0 sm:text-left">
    New Custom Report
  </h2>

  <button
    onClick={() => setOpenModal(false)}
    className="self-end  p-2 rounded-md hover:bg-gray-100 transition"
  >
    <i className="fa-solid fa-xmark text-lg sm:text-xl"></i>
  </button>
</div>

      <div className="p-6 pt-0">
        <p className="text-gray-600 mb-4">
          Select the report that you want to customize and create a new custom report.
        </p>

        <select className="w-full border rounded-md px-4 py-2 mb-6">
          <option>Select a Report</option>
        </select>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
<button className="bg-blue-500 text-white px-6 py-2 rounded-md w-full sm:w-auto">
                Save & Proceed
          </button>
          <button
            onClick={() => setOpenModal(false)}
            className="border px-6 py-2 rounded-md"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
    </div>
    </div>
  );
}