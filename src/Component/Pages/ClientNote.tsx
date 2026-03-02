import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

type FormDataType = {
  clientName: string;
  creditNoteNo: string;
  invoiceRefNo: string;
  itemDescription: string;
  date: string;
  creditAmount: string;
  status: string;
  remarks: string;
};

type ErrorType = Partial<FormDataType>;

type CustomField = {
  id: number;
  label: string;
  type: "text" | "number" | "email";
  value: string;
};

export default function ClientNote() {
  const [isNew, setIsNew] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    clientName: "",
    creditNoteNo: "",
    invoiceRefNo: "",
    itemDescription: "",
    date: "",
    creditAmount: "",
    status: "",
    remarks: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});
  const [customFields, setCustomFields] = useState<CustomField[]>([]);

  const [popupSection, setPopupSection] = useState<"other" | null>(null);

  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState<"text" | "number">("text");

  const handleAddCustomField = () => {
    if (!newFieldLabel.trim()) return;

    const newField: CustomField = {
      id: Date.now(),
      label: newFieldLabel,
      type: newFieldType,
      value: "",
    };

    if (popupSection === "other") {
      setCustomFields((prev) => [...prev, newField]);
    }

    setNewFieldLabel("");
    setNewFieldType("text");
    setPopupSection(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAttachments(file);
    e.target.value = "";
  };

  const handleRemoveFile = () => {
    setAttachments(null);
  };
  const [attachments, setAttachments] = useState<File | null>(null);

  const otherFields = [
    {
      label: "Client Name",
      name: "clientName",
      type: "select",
      options: ["Ramco Industries"],
      addMore: true,
    },
    {
      label: "Credit Note No.",
      name: "creditNoteNo",
      type: "text",
      placeholder: "credit note no",
    },
    {
      label: "Invoice Ref No.",
      name: "invoiceRefNo",
      type: "text",
      placeholder: "invoice ref no",
    },
    {
      label: "Item / Description",
      name: "itemDescription",
      type: "text",
      placeholder: "item/desciption",
    },
    { label: "Date", name: "date", type: "date" },
    {
      label: "Credit Amount",
      name: "creditAmount",
      type: "text",
      placeholder: "credit amount",
    },
    {
      label: "Status",
      name: "status",
      type: "select",
      options: ["Adjusted", "Pending"],
    },
    {
      label: "Remarks",
      name: "remarks",
      type: "textarea",
      placeholder: "remark",
    },
  ];

  const validateForm = () => {
    let isValid = true;
    const newErrors: ErrorType = {};

    if (!formData.clientName) newErrors.clientName = "Client Name is required";

    if (!formData.creditNoteNo)
      newErrors.creditNoteNo = "Credit Note No is required";

    if (!formData.invoiceRefNo)
      newErrors.invoiceRefNo = "Invoice Ref No is required";

    if (!formData.itemDescription)
      newErrors.itemDescription = "Item Description is required";

    if (!formData.date) newErrors.date = "Date is required";

    if (!formData.creditAmount)
      newErrors.creditAmount = "Credit Amount is required";
    else if (Number(formData.creditAmount) <= 0)
      newErrors.creditAmount = "Amount must be greater than 0";

    if (!formData.status) newErrors.status = "Status is required";

    if (Object.keys(newErrors).length > 0) {
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (field: keyof FormDataType, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const renderContent = () => {
    if (isNew) {
      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 sm:px-6 py-4 border-b border-gray-300">
            <h2 className="text-base sm:text-lg font-semibold">
              Add Credit Notes - Client
            </h2>

            <button className="self-start cu sm:self-auto bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
              <i className="fa-solid fa-ellipsis"></i>
            </button>
          </div>

          <div className="p-8 space-y-2">
            <div className="lg:hidden mb-4">
              <button onClick={() => setPopupSection("other")} className="flex items-center gap-2 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                <span className="text-lg p-1 rounded leading-none border border-red-500">
                  <i className="fa-solid fa-plus text-red-500"></i>
                </span>
                <span>Add More Fields</span>
              </button>
            </div>
            
            <div className="space-y-2">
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
                        onChange={(e) =>
                          handleChange(
                            field.name as keyof FormDataType,
                            e.target.value,
                          )
                        }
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
                        onChange={(e) =>
                          handleChange(
                            field.name as keyof FormDataType,
                            e.target.value,
                          )
                        }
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
                        value={formData[field.name as keyof FormDataType]}
                        onChange={(e) =>
                          handleChange(
                            field.name as keyof FormDataType,
                            e.target.value,
                          )
                        }
                        className={`w-full border rounded-md px-3 py-2 ${
                          errors[field.name as keyof FormDataType]
                            ? "border-red-500"
                            : "border-gray-300"
                        } focus:outline-none focus:ring-0 focus:border-gray-400`}
                      />
                    )}

                    {field.type === "textarea" && (
                      <textarea
                        value={formData[field.name as keyof FormDataType]}
                        onChange={(e) =>
                          handleChange(
                            field.name as keyof FormDataType,
                            e.target.value,
                          )
                        }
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

                  {index === 0 && field.addMore && (
                    <div className="hidden lg:flex items-center lg:col-span-1">
                      <button
                        onClick={() => setPopupSection("other")}
                        className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap"
                      >
                        <span className="text-lg p-1 rounded leading-none border-2 border-[#9D3939]">
                          <i className="fa-solid fa-plus text-[#9D3939]"></i>
                        </span>
                        <span>Add More Fields</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {customFields.map((field) => (
                <div
                  key={field.id}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6 mt-3"
                >
                  <label className="font-medium">{field.label}</label>

                  <input
                    type={field.type}
                    value={field.value}
                    placeholder={field.label}
                    onChange={(e) =>
                      setCustomFields((prev) =>
                        prev.map((f) =>
                          f.id === field.id
                            ? { ...f, value: e.target.value }
                            : f,
                        ),
                      )
                    }
                    className="w-full border rounded-md px-3 py-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-gray-400"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-3 flex items-start gap-2">
              <label className="flex items-center gap-4 border rounded-md px-4 py-2 bg-white cursor-pointer hover:bg-gray-50 w-full sm:w-60 border-gray-400">
                <i className="fa-solid fa-paperclip text-blue-600"></i>
                <span className="text-sm text-gray-600">Add Attachments</span>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

               {attachments && (
                <div className="mt-2 max-w-[10%]">
                  <div className="flex items-center justify-between bg-gray-100 border border-gray-300 rounded px-2 py-1 text-xs">
                    <span className="truncate text-gray-700">
                      {attachments.name}
                    </span>

                    <button
                      onClick={handleRemoveFile}
                      className="text-red-500 hover:text-red-700 ml-2"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}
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

          {popupSection && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white w-[400px] rounded-lg shadow-lg p-6">
                <h2 className="text-lg font-semibold mb-4">
                  Create Custom Field
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Field Name</label>
                    <input
                      type="text"
                      value={newFieldLabel}
                      onChange={(e) => setNewFieldLabel(e.target.value)}
                      placeholder="Enter field name"
                      className="w-full border rounded-md px-3 py-2 mt-1 border-gray-300 focus:outline-none focus:ring-0 focus:border-gray-600"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Field Type</label>
                    <select
                      value={newFieldType}
                      onChange={(e) =>
                        setNewFieldType(e.target.value as "text" | "number")
                      }
                      className="w-full border rounded-md px-3 py-2 mt-1 border-gray-300 focus:outline-none focus:ring-0 focus:border-gray-600"
                    >
                      <option value="text">Text</option>
                      <option value="number">Number</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setPopupSection(null)}
                    className="px-4 py-2 border rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleAddCustomField}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="bg-white border border-gray-300 rounded-lg shadow">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold">Credit Notes - Client</h2>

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
