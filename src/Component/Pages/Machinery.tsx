import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

type FormDataType = {
  Name: string;
  machinery: string;
  serialNumber: string;
  material: string;
  unit: string;
  quantity: string;
  machineryImage: File | null;
  fromDate: string;
  dueDate: string;
  creditAmount: string;
  remarks: string;
};

type ErrorType = Partial<Record<keyof FormDataType, string>>;

export default function Machinery() {
  const [isNew, setIsNew] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    Name: "",
    machinery: "",
    serialNumber: "",
    material: "",
    unit: "",
    quantity: "",
    machineryImage: null,
    fromDate: "",
    dueDate: "",
    creditAmount: "",
    remarks: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const otherFields = [
    {
      label: "Name",
      name: "Name",
      type: "select",
      options: ["Delphi TVS"],
      addMore: true,
    },
    {
      label: "Machinery",
      name: "machinery",
      type: "select",
      options: ["Office"],
    },
    {
      label: "Serial Number",
      name: "serialNumber",
      type: "text",
      placeholder: "Serial Number",
    },
    {
      label: "Material",
      name: "material",
      type: "text",
      placeholder: "Material",
    },
    { label: "Unit", name: "unit", type: "text", placeholder: "Unit" },
    {
      label: "Quantity",
      name: "quantity",
      type: "text",
      placeholder: "Quantity",
    },
    { label: "Machinery Image", name: "machineryImage", type: "file" },
    { label: "From Date", name: "fromDate", type: "date" },
    { label: "Due Date", name: "dueDate", type: "date" },
    {
      label: "Credit Amount",
      name: "creditAmount",
      type: "text",
      placeholder: "Credit Amount",
    },
    {
      label: "Remarks",
      name: "remarks",
      type: "textarea",
      placeholder: "Remark",
    },
  ];

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormDataType, string>> = {};

    if (!formData.Name) newErrors.Name = "Name is required";

    if (!formData.machinery) newErrors.machinery = "Machinery is required";

    if (!formData.serialNumber)
      newErrors.serialNumber = "Serial Number is required";

    if (!formData.material) newErrors.material = "Material is required";

    if (!formData.unit) newErrors.unit = "Unit is required";

    if (!formData.quantity) newErrors.quantity = "Quantity is required";
    else if (Number(formData.quantity) <= 0)
      newErrors.quantity = "Quantity must be greater than 0";

    if (!formData.machineryImage)
      newErrors.machineryImage = "Machinery Image is required";

    if (!formData.fromDate) newErrors.fromDate = "From Date is required";

    if (!formData.dueDate) newErrors.dueDate = "Due Date is required";

    if (!formData.creditAmount)
      newErrors.creditAmount = "Credit Amount is required";
    else if (Number(formData.creditAmount) <= 0)
      newErrors.creditAmount = "Amount must be greater than 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const renderContent = () => {
    if (isNew) {
      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 sm:px-6 py-4 border-b border-gray-300">
            <h2 className="text-base sm:text-lg font-semibold">Machinery</h2>

            <button className="self-start cu sm:self-auto bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
              <i className="fa-solid fa-ellipsis"></i>
            </button>
          </div>

          <div className="p-8 space-y-2">
            <div className="lg:hidden mb-4">
              <button className="flex items-center gap-2 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                <span className="text-lg p-1 rounded leading-none border border-red-500">
                  <i className="fa-solid fa-plus text-red-500"></i>
                </span>
                <span>Add More Fields</span>
              </button>
            </div>

            {otherFields.map((field, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
              >
                <label className="font-medium lg:col-span-1">
                  {field.label}
                </label>

                <div className="flex flex-col w-full lg:col-span-1">
                  {field.type === "text" && (
                    <input
                      placeholder={field.placeholder}
                      type="text"
                      
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated[field.name as keyof FormDataType];
                          return updated;
                        });
                      }}
                      className={`w-full border rounded-md px-3 py-2 ${
                        errors[field.name as keyof FormDataType]
                          ? "border-red-500"
                          : "border-gray-300"
                      } focus:outline-none focus:ring-0 focus:border-gray-400`}
                    />
                  )}

                  {field.type === "select" && (
                    <select
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated[field.name as keyof FormDataType];
                          return updated;
                        });
                      }}
                      className={`w-full border rounded-md px-3 py-2 ${
                        errors[field.name as keyof FormDataType]
                          ? "border-red-500"
                          : "border-gray-300"
                      } focus:outline-none focus:ring-0 focus:border-gray-400`}
                    >
                      <option value="">Select {field.label}</option>
                      {field.options?.map((option, i) => (
                        <option key={i} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type === "date" && (
                    <input
                      type="date"
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated[field.name as keyof FormDataType];
                          return updated;
                        });
                      }}
                      className={`w-full border rounded-md px-3 py-2 ${
                        errors[field.name as keyof FormDataType]
                          ? "border-red-500"
                          : "border-gray-300"
                      } focus:outline-none focus:ring-0 focus:border-gray-400`}
                    />
                  )}

                  {field.type === "textarea" && (
                    <textarea
                      placeholder={field.placeholder}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated[field.name as keyof FormDataType];
                          return updated;
                        });
                      }}
                      className={`w-full border rounded-md px-3 py-2 bg-[#EFEFEF] ${
                        errors[field.name as keyof FormDataType]
                          ? "border-red-500"
                          : "border-gray-300"
                      } focus:outline-none focus:ring-0 focus:border-gray-400`}
                    />
                  )}

                  {field.type === "file" && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;

                        setFormData({
                          ...formData,
                          machineryImage: file,
                        });

                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated.machineryImage;
                          return updated;
                        });
                      }}
                      className={`w-full border rounded-md px-3 py-2 ${
                        errors.machineryImage
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />
                  )}

                  {errors[field.name as keyof FormDataType] && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[field.name as keyof FormDataType]}
                    </p>
                  )}
                </div>

                {index === 0 && field.addMore && (
                  <div className="hidden lg:flex items-center lg:col-span-1">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                      <span className="text-lg p-1 rounded leading-none border border-red-500">
                        <i className="fa-solid fa-plus text-red-500"></i>
                      </span>
                      <span>Add More Fields</span>
                    </button>
                  </div>
                )}
              </div>
            ))}

            <div>
              <label className="flex items-center gap-4 border rounded-md px-4 py-2 bg-white cursor-pointer hover:bg-gray-50 w-full sm:w-45 border-gray-400">
                <i className="fa-solid fa-paperclip text-blue-600"></i>
                <span className="text-sm text-gray-600">Add Attachments</span>
                <input type="file" className="hidden" />
              </label>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => {
                  if (validateForm()) {
                    alert("Credit Note Saved Successfully");
                  }
                }}
                className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-md hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsNew(false)}
                className="border cursor-pointer border-gray-300 px-6 py-2 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white border border-gray-300 rounded-lg shadow">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold">Machinery</h2>

          <div className="flex gap-4">
            <button
              onClick={() => setIsNew(true)}
              className="bg-blue-500 px-4 py-1 rounded text-white hover:bg-blue-600"
            >
              <i className="fa-regular fa-square-plus  text-2xl mr-1"></i> Add
            </button>

            <button className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
              <i className="fa-solid fa-ellipsis"></i>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <div className="flex-1 p-6 bg-gray-100 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
