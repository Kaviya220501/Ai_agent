import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

type FormDataType = {
  ClientPO: string;
  ExpenseType: string;
  ClientName: string;
  Status: string;
  Project: string;
  date: string;
  itemDescription: string;
};

type ErrorType = Partial<FormDataType>;

export default function ClientNote() {
  const [isNew, setIsNew] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    ClientPO: "",
    ExpenseType: "",
    ClientName: "",
    Status: "",
    Project: "",
    date: "",
    itemDescription: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const otherFields = [
    {
      label: "Client PO",
      name: "ClientPO",
      type: "text",
      options: ["Bright Cables"],
      addMore: true,
    },
    {
      label: "Expense Type",
      name: "ExpenseType",
      type: "select",
      options: ["Food"],
    },
    {
      label: "Client Name",
      name: "ClientName",
      type: "text",
      placeholder: "Client Name",
    },

    {
      label: "Status",
      name: "Status",
      type: "select",
      options: ["In Progress", "In Pending"],
    },

    {
      label: "Project",
      name: "Project",
      type: "text",
      placeholder: "Location of erection work",
    },

    { label: "PO Date", name: "date", type: "date" },

    {
      label: "Add Description",
      name: "itemDescription",
      type: "text",
      placeholder: "Enter Description",
    },
  ];

  const validateForm = () => {
    const newErrors: ErrorType = {};

    if (!formData.ClientPO) newErrors.ClientPO = "ClientPO is required";

    if (!formData.ExpenseType)
      newErrors.ExpenseType = "Expense Type No is required";
    if (!formData.ClientName)
      newErrors.ClientName = "Client Name No is required";
    if (!formData.Status) newErrors.Status = "Status is required";
    if (!formData.Project) newErrors.Project = "Project is required";

    if (!formData.itemDescription)
      newErrors.itemDescription = "Item Description is required";

    if (!formData.date) newErrors.date = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);
    setAttachments((prev) => [...prev, ...fileArray]);
    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const renderContent = () => {
    if (isNew) {
      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 sm:px-6 py-4 border-b border-gray-300">
            <h2 className="text-base sm:text-lg font-semibold">Add Expense</h2>
          </div>

          <div className="p-8 space-y-2">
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
                      value={formData[field.name as keyof FormDataType]}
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
                      value={formData[field.name as keyof FormDataType]}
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
                      value={formData[field.name as keyof FormDataType]}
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
                      value={formData[field.name as keyof FormDataType]}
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

                  {errors[field.name as keyof FormDataType] && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors[field.name as keyof FormDataType]}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6">
              <label className="font-medium lg:col-span-1">Document</label>

              <div className="flex flex-col w-full lg:col-span-1">
                <label className="flex items-center gap-3 border rounded-md px-4 py-2 bg-white cursor-pointer hover:bg-gray-50 border-gray-300">
                  <i className="fa-solid fa-upload text-gray-600"></i>
                  <span className="text-sm text-gray-600">Upload File</span>
                  <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
                </label>
                {attachments.length > 0 && (
                <div className="mt-2 space-y-1 max-w-[40%]">
                  {attachments.map((file, index) => (
                    <div
                      key={index}
                      className="flex  items-center justify-between bg-gray-100 border border-gray-300 rounded px-2 py-1 text-xs"
                    >
                      <span className="truncate text-gray-700">
                        {file.name}
                      </span>

                      <button
                        onClick={() => handleRemoveFile(index)}
                        className="text-red-500 hover:text-red-700 ml-2"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
              </div>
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
          <h2 className="text-lg font-semibold">All Expenses</h2>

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
