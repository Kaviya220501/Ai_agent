"use client";
import React, { useState, useRef, useEffect } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

export default function AccountProfile() {
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [countries, setCountries] = useState<any[]>([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,idd,cca2")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data
          .map((c: any) => ({
            name: c.name.common,
            dialCode: (c.idd?.root || "") + (c.idd?.suffixes?.[0] || ""),
            iso2: c.cca2,
          }))
          .filter((c: any) => c.dialCode); // remove empty ones

        setCountries(
          formatted.sort((a: any, b: any) => a.name.localeCompare(b.name)),
        );
      });
  }, []);

  const handleSave = () => {
    if (image) {
      localStorage.setItem("profileImage", image);
    } else {
      localStorage.removeItem("profileImage");
    }

    alert("Profile updated successfully!");
  };

  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setImage(savedImage);
    }
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-6 mb-6 gap-4">
              <h2 className="text-2xl font-semibold">My Profile</h2>

              <div className="flex gap-3">
                <button className="px-4 py-2 bg-red-500 text-white rounded-md text-sm hover:bg-red-600">
                  Logout
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full border overflow-hidden bg-gray-100 flex items-center justify-center">
                {image ? (
                  <img
                    src={image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <i className="fa-solid fa-user text-gray-400 text-4xl"></i>
                )}
              </div>

              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100"
                >
                  Upload Image
                </button>
                {image && (
                  <button
                    onClick={() => setImage(null)}
                    className="px-4 py-2 border text-red-500 rounded-md text-sm hover:bg-red-50 ml-3"
                  >
                    Remove Image
                  </button>
                )}
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4">Personal Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <select className="w-full border rounded-md px-3 py-2 ">
                  <option>Mr</option>
                  <option>Ms</option>
                  <option>Mrs</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <div className="flex items-center border rounded-md overflow-hidden">
                  <input
                    type="text"
                    value={dialCode}
                    readOnly
                    className="w-15 bg-gray-100 text-center py-2 border-r border-gray-300 outline-none"
                  />

                  <input
                    type="tel"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      setPhoneNumber(value);
                    }}
                    className="flex-1 px-3 py-2 outline-none"
                    placeholder="Enter 10 digit number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => {
                    const country = countries.find(
                      (c) => c.name === e.target.value,
                    );
                    setSelectedCountry(e.target.value);
                    setDialCode(country?.dialCode || "");
                  }}
                  className="w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select Country</option>
                  {countries.map((c) => (
                    <option key={c.iso2} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-4">Change Password</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
