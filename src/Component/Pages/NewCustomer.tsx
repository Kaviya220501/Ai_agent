import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import { useNavigate } from "react-router-dom";

type ContactField = {
  type?: string;
  placeholder?: string;
  icon?: string;
  options?: string[];
  width?: string;
};

type ContactSection = {
  label: string;
  type: "name-group" | "input" | "phone-group";
  inputType?: string;
  placeholder?: string;
  fields?: ContactField[];
};

type FormState = {
  // Top Section
  title: string;
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  workPhone: string;
  mobile: string;

  // Other Tab
  pan: string;
  gst: string;
  vendorCode: string;
  businessLicense: string;
  customerId: string;
  accountType: string;
  paymentTerm: string;
  language: string;
  document: File | null;

  // Address Tab
  attention: string;
  country: string;
  addr1: string;
  addr2: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;

  // Contact Tab
  contactTitle: string;
  contactFirst: string;
  contactLast: string;
  contactEmail: string;
  contactWorkPhone: string;
  contactMobile: string;

  // Remarks
  remarks: string;
};

export default function NewCustomer() {
  const [activeTab, setActiveTab] = useState("other");
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const topFields = [
    { label: "Company Name", placeholder: "Company name", type: "text" },
    { label: "Email Address", placeholder: "Email Address", type: "email" },
  ];

  const tabs = [
    { key: "other", label: "Other Details" },
    { key: "address", label: "Address" },
    { key: "contact", label: "Contact Person" },
    { key: "remarks", label: "Remarks" },
  ];

  const otherFields = [
    { label: "PAN", placeholder: "PAN Number", addMore: true },
    { label: "GST Number", placeholder: "GST Number" },
    { label: "Vendor Code Reg. No.", placeholder: "Vendor Code Reg. No." },
    { label: "Business License Num", placeholder: "Business License Number" },
    { label: "Customer ID", placeholder: "Customer ID" },
    {
      label: "Account Type",
      type: "select",
      options: ["Customer", "Vendor", "Both"],
    },
    {
      label: "Payment Term",
      type: "select",
      options: ["Immediate", "15 Days", "30 Days", "45 Days"],
    },
    {
      label: "Language",
      type: "select",
      options: ["English", "Hindi", "Tamil", "Telugu"],
    },
    {
      label: "Document",
      type: "file",
      placeholder: "upload file",
    },
  ];

  const addressfield = [
    {
      label: "Attention",
      type: "text",
      placeholder: "PAN Number",
      addMore: true,
    },
    { label: "Country", type: "select", options: ["India", "USA", "UK"] },
    {
      label: "Address",
      type: "textarea",
      placeholder: "Street 1",
      key: "addr1",
    },
    {
      label: "Address",
      type: "textarea",
      placeholder: "Street 2",
      key: "addr2",
    },
    { label: "City", type: "text", placeholder: "Enter your city" },
    {
      label: "State",
      type: "select",
      options: ["Tamil Nadu", "Karnataka", "Maharashtra"],
    },
    { label: "Pincode", type: "text", placeholder: "PinCode" },
    { label: "Phone", type: "text", placeholder: "Phone Number" },
  ];

  const contactSections: ContactSection[] = [
    {
      label: "Multi-Contact",
      type: "name-group",
      fields: [
        { type: "select", options: ["Mr.", "Mrs.", "Ms."] },
        { type: "text", placeholder: "First name" },
        { type: "text", placeholder: "Last name" },
      ],
    },
    {
      label: "Email Address",
      type: "input",
      inputType: "email",
      placeholder: "Email Address",
    },
    {
      label: "Phone",
      type: "phone-group",
      fields: [
        { placeholder: "Work Phone", icon: "fa-mobile-screen-button" },
        { placeholder: "Phone", icon: "fa-mobile-screen-button" },
      ],
    },
  ];

  const [formData, setFormData] = useState<FormState>({
    title: "",
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    workPhone: "",
    mobile: "",

    pan: "",
    gst: "",
    vendorCode: "",
    businessLicense: "",
    customerId: "",
    accountType: "",
    paymentTerm: "",
    language: "",
    document: null,

    attention: "",
    country: "",
    addr1: "",
    addr2: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",

    contactTitle: "",
    contactFirst: "",
    contactLast: "",
    contactEmail: "",
    contactWorkPhone: "",
    contactMobile: "",

    remarks: "",
  });

  const handleChange = (name: keyof FormState, value: string | File | null) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  const validateForm = () => {
    const newErrors: Partial<FormState> = {};

    // Top Section
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.companyName)
      newErrors.companyName = "Company name is required";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    // Other Tab
    if (!formData.pan) newErrors.pan = "PAN is required";
    if (!formData.accountType) newErrors.accountType = "Select account type";

    // Address
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.addr1) newErrors.addr1 = "Address is required";
    if (!formData.city) newErrors.city = "City is required";

    // Contact
    if (!formData.contactFirst)
      newErrors.contactFirst = "Contact first name required";

    if (!formData.contactEmail)
      newErrors.contactEmail = "Contact email required";

    // Remarks
    if (!formData.remarks) newErrors.remarks = "Remarks required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">
                New Client
              </h2>
            </div>

            <div className="px-4 sm:px-6 py-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6">
                <label className="font-medium">Client Name</label>

                <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row gap-4">
                  <select
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="border rounded-md px-3 py-2 w-full sm:w-44"
                  >
                    <option value="">Select</option>
                    <option>Mr.</option>
                    <option>Mrs.</option>
                    <option>Ms.</option>
                  </select>

                  <input
                    type="text"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full ${
                      errors.firstName ? "border-red-500" : "border-gray-300"
                    }`}
                  />

                  <input
                    type="text"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    className="border rounded-md px-3 py-2 w-full border-gray-300"
                  />

                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.firstName}
                    </p>
                  )}
                </div>
              </div>

              {topFields.map((field, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                >
                  <label className="font-medium">{field.label}</label>

                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={
                      field.label === "Company Name"
                        ? formData.companyName
                        : formData.email
                    }
                    onChange={(e) =>
                      handleChange(
                        field.label === "Company Name"
                          ? "companyName"
                          : "email",
                        e.target.value,
                      )
                    }
                    className={`col-span-1 sm:col-span-1 lg:col-span-1 border rounded-md px-3 py-2 w-full ${
                      field.label === "Company Name" && errors.companyName
                        ? "border-red-500"
                        : field.label === "Email Address" && errors.email
                          ? "border-red-500"
                          : "border-gray-300"
                    }`}
                  />

                  {field.label === "Company Name" && errors.companyName && (
                    <p className="text-red-500 text-xs">{errors.companyName}</p>
                  )}

                  {field.label === "Email Address" && errors.email && (
                    <p className="text-red-500 text-xs">{errors.email}</p>
                  )}
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6">
                <label className="font-medium">Phone</label>

                <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    placeholder="Work Phone"
                    className="border rounded-md px-3 py-2 w-full"
                  />

                  <input
                    type="text"
                    placeholder="Mobile"
                    className="border rounded-md px-3 py-2 w-full"
                  />

                  <button className="flex items-center justify-center sm:justify-start gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                    <span className="text-lg p-1 rounded leading-none border border-red-500">
                      <i className="fa-solid fa-plus text-red-500"></i>
                    </span>
                    <span>Add More Fields</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="border-b border-gray-200 px-4 sm:px-6">
              <div className="flex gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`py-4 text-sm font-medium transition border-b-2 ${
                      activeTab === tab.key
                        ? "text-blue-600 border-blue-600"
                        : "text-gray-600 hover:text-gray-800 border-transparent"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-4 sm:px-6 py-6">
              {activeTab === "other" && (
                <div className="space-y-6">
                  {otherFields.map((field, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                    >
                      <label className="font-medium">{field.label}</label>

                      {!field.type && (
                        <>
                          <input
                            type="text"
                            placeholder={field.placeholder}
                            value={
                              field.label === "PAN"
                                ? formData.pan
                                : field.label === "GST Number"
                                  ? formData.gst
                                  : field.label === "Vendor Code Reg. No."
                                    ? formData.vendorCode
                                    : field.label === "Business License Num"
                                      ? formData.businessLicense
                                      : field.label === "Customer ID"
                                        ? formData.customerId
                                        : ""
                            }
                            onChange={(e) =>
                              handleChange(
                                field.label === "PAN"
                                  ? "pan"
                                  : field.label === "GST Number"
                                    ? "gst"
                                    : field.label === "Vendor Code Reg. No."
                                      ? "vendorCode"
                                      : field.label === "Business License Num"
                                        ? "businessLicense"
                                        : "customerId",
                                e.target.value,
                              )
                            }
                            className={`w-full border rounded-md px-3 py-2 ${
                              field.label === "PAN" && errors.pan
                                ? "border-red-500"
                                : "border-gray-300"
                            }`}
                          />

                          {field.label === "PAN" && errors.pan && (
                            <p className="text-red-500 text-xs">{errors.pan}</p>
                          )}
                        </>
                      )}

                      {field.type === "select" && (
                        <select
                          value={
                            field.label === "Account Type"
                              ? formData.accountType
                              : field.label === "Payment Term"
                                ? formData.paymentTerm
                                : formData.language
                          }
                          onChange={(e) =>
                            handleChange(
                              field.label === "Account Type"
                                ? "accountType"
                                : field.label === "Payment Term"
                                  ? "paymentTerm"
                                  : "language",
                              e.target.value,
                            )
                          }
                          className={`w-full border rounded-md px-3 py-2 ${
                            field.label === "Account Type" && errors.accountType
                              ? "border-red-500"
                              : "border-gray-300"
                          }`}
                        >
                          <option value="">Select {field.label}</option>
                          {field.options?.map((option, i) => (
                            <option key={i} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}

                      {field.type === "file" && (
                        <div>
                          <label className="flex items-center gap-4 border rounded-md px-4 py-2 bg-white cursor-pointer hover:bg-gray-50 w-full sm:w-40">
                            <i className="fa-solid fa-arrow-up-from-bracket text-gray-600"></i>
                            <span className="text-sm text-gray-600">
                              {field.placeholder || "Upload file"}
                            </span>
                            <input
                              type="file"
                              className="hidden"
                              onChange={(e) =>
                                handleChange(
                                  "document",
                                  e.target.files?.[0] || null,
                                )
                              }
                            />
                          </label>
                        </div>
                      )}

                      {field.addMore && (
                        <button className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                          <span className="text-lg p-1 rounded leading-none border border-red-500">
                            <i className="fa-solid fa-plus text-red-500"></i>
                          </span>
                          <span>Add More Fields</span>
                        </button>
                      )}
                    </div>
                  ))}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                      Save
                    </button>
                    <button
                      onClick={() => navigate("/client")}
                      className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "address" && (
                <div className="space-y-6">
                  {addressfield.map((field, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                    >
                      <label className="font-medium">{field.label}</label>

                      {field.type === "text" && (
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          className="w-full border rounded-md px-3 py-2"
                        />
                      )}

                      {field.type === "select" && (
                        <select className="w-full border rounded-md px-3 py-2 bg-white">
                          <option value="">Select {field.label}</option>
                          {field.options?.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {field.type === "textarea" && (
                        <textarea
                          placeholder={field.placeholder}
                          rows={2}
                          className="w-full border rounded-md px-3 py-2 resize-none"
                        />
                      )}

                      {field.addMore && (
                        <button className="flex items-center gap-2 py-2 px-3 rounded-md hover:bg-red-50 transition whitespace-nowrap">
                          <span className="text-lg p-1 rounded leading-none border border-red-500">
                            <i className="fa-solid fa-plus text-red-500"></i>
                          </span>
                          <span>Add More Fields</span>
                        </button>
                      )}
                    </div>
                  ))}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                      Save
                    </button>
                    <button
                      onClick={() => navigate("/client")}
                      className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-100 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "contact" && (
                <div className="space-y-6">
                  {contactSections.map((section, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                    >
                      <label className="font-medium">{section.label}</label>

                      {section.type === "name-group" && (
                        <div className="flex flex-col sm:flex-row gap-4 lg:col-span-3">
                          {section.fields?.map((f, i) =>
                            f.type === "select" ? (
                              <select
                                key={i}
                                className="border rounded-md px-3 py-2 w-full sm:w-44 bg-white"
                              >
                                <option value="">Select</option>
                                {f.options?.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                key={i}
                                type="text"
                                placeholder={f.placeholder}
                                className="border rounded-md px-3 py-2 w-full"
                              />
                            ),
                          )}
                        </div>
                      )}

                      {section.type === "input" && (
                        <input
                          type={section.inputType || "text"}
                          placeholder={section.placeholder}
                          className="w-full border rounded-md px-3 py-2"
                        />
                      )}

                      {section.type === "phone-group" &&
                        section.fields?.map((f, i) => (
                          <div key={i} className="relative w-full">
                            <input
                              type="text"
                              placeholder={f.placeholder}
                              className="w-full border rounded-md px-3 py-2 pr-10"
                            />
                            <i
                              className={`fa-solid ${f.icon} absolute right-3 top-3 text-gray-400`}
                            ></i>
                          </div>
                        ))}
                    </div>
                  ))}

                  <div className="space-y-4 pt-2">
                    <button className="flex items-center gap-2 cursor-pointer">
                      <span className="flex items-center justify-center w-5 h-5 border border-red-500 rounded text-red-500">
                        <i className="fa-solid fa-plus text-xs"></i>
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Add Another Contact
                      </span>
                    </button>

                    <button className="flex items-center gap-2 cursor-pointer">
                      <span className="flex items-center justify-center w-5 h-5 border border-red-500 rounded text-red-500">
                        <i className="fa-solid fa-plus text-xs"></i>
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Add More Fields
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                      Save
                    </button>
                    <button
                      onClick={() => navigate("/client")}
                      className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-100 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "remarks" && (
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                      Remarks
                    </label>
                    <textarea
                      placeholder="Enter your remarks here..."
                      className="w-full min-h-[100px] p-3 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-blue-500 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
                    <button className="bg-blue-600 text-white px-8 py-2 rounded-md hover:bg-blue-700 transition font-medium">
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/client")}
                      className="border border-gray-300 px-8 py-2 rounded-md hover:bg-gray-50 transition text-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
