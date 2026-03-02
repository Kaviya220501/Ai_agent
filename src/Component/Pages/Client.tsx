"use client";

import { useEffect, useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import { useNavigate } from "react-router-dom";

type FormErrors = Partial<Record<keyof FormState, string>>;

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
  title: string;
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  workPhone: string;
  mobile: string;

  pan: string;
  gst: string;
  vendorCode: string;
  businessLicense: string;
  customerId: string;
  accountType: string;
  paymentTerm: string;
  language: string;
  document: File | null;

  attention: string;
  country: string;
  addr1: string;
  addr2: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;

  contactTitle: string;
  contactFirst: string;
  contactLast: string;
  contactEmail: string;
  contactWorkPhone: string;
  contactMobile: string;
  remarks: string;
};

interface Client {
  id: number;
  ClientName: string;
  EmailAddress: string;
  Address: string;
  Phone: number;
  PanNo: string;
  GstNo: string;
  VendorCode: string;
  ContactNo: string;
}

type CustomField = {
  id: number;
  label: string;
  type: "text" | "number" | "email";
  value: string;
};

export default function Client() {
  const [countries, setCountries] = useState<
    { name: string; states: { name: string }[] }[]
  >([]);
  const [states, setStates] = useState<{ name: string }[]>([]);
  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const [otherCustomFields, setOtherCustomFields] = useState<CustomField[]>([]);
  const [addressCustomFields, setAddressCustomFields] = useState<CustomField[]>(
    [],
  );
  const [contactCustomFields, setContactCustomFields] = useState<CustomField[]>(
    [],
  );
  const [popupSection, setPopupSection] = useState<
    "other" | "address" | "contact" | "phone" | null
  >(null);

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

    if (popupSection === "phone") {
      setCustomFields((prev) => [...prev, newField]);
    }

    if (popupSection === "other") {
      setOtherCustomFields((prev) => [...prev, newField]);
    }

    if (popupSection === "address") {
      setAddressCustomFields((prev) => [...prev, newField]);
    }

    if (popupSection === "contact") {
      setContactCustomFields((prev) => [...prev, newField]);
    }

    setNewFieldLabel("");
    setNewFieldType("text");
    setPopupSection(null);
  };

  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/states")
      .then((res) => res.json())
      .then((data) => setCountries(data.data))
      .catch((err) => console.error(err));
  }, []);

  const handleCountryChange = (countryName: string) => {
    setFormData((prev) => ({ ...prev, country: countryName, state: "" }));

    const selectedCountry = countries.find((c) => c.name === countryName);
    setStates(selectedCountry?.states || []);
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

  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [activeTab, setActiveTab] = useState("other");
  const [errors, setErrors] = useState<FormErrors>({});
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

  useEffect(() => {
    fetch("http://localhost:3000/client")
      .then((res) => res.json())
      .then((data) => {
        const clientData = Array.isArray(data)
          ? data
          : Array.isArray(data?.client)
            ? data.client
            : [];

        setClients(clientData);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load client data");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-6">Loading clients...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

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
    { label: "Country", type: "select" },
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

  // const handleChange = (name: keyof FormState, value: string | File | null) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));

  //   setErrors((prev) => {
  //     const updated = { ...prev };
  //     delete updated[name];
  //     return updated;
  //   });
  // };

  const handleChange = (name: keyof FormState, value: string | File | null) => {
    const phoneFields: (keyof FormState)[] = [
      "workPhone",
      "mobile",
      "phone",
      "contactWorkPhone",
      "contactMobile",
    ];

    if (phoneFields.includes(name) && typeof value === "string") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "pincode" && typeof value === "string") {
      value = value.replace(/\D/g, "").slice(0, 6);
    }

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
    const newErrors: FormErrors = {};

    if (!formData.title) newErrors.title = "Select title";

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";

    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.companyName.trim())
      newErrors.companyName = "Company name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.workPhone.trim()) newErrors.workPhone = "Work phone required";
    else if (!/^[0-9]{10}$/.test(formData.workPhone))
      newErrors.workPhone = "Work phone must be exactly 10 digits";

    if (!formData.mobile.trim()) newErrors.mobile = "Mobile number required";
    else if (!/^[0-9]{10}$/.test(formData.mobile))
      newErrors.mobile = "Mobile must be 10 digits";

    if (!formData.pan.trim()) newErrors.pan = "PAN is required";
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pan))
      newErrors.pan = "Invalid PAN format (ABCDE1234F)";

    if (!formData.gst.trim()) newErrors.gst = "GST number required";
    else if (
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{3}$/.test(formData.gst)
    )
      newErrors.gst = "Invalid GST format";

    if (!formData.vendorCode.trim())
      newErrors.vendorCode = "Vendor code required";

    if (!formData.businessLicense.trim())
      newErrors.businessLicense = "Business license required";

    if (!formData.customerId.trim())
      newErrors.customerId = "Customer ID required";

    if (!formData.accountType) newErrors.accountType = "Select account type";

    if (!formData.paymentTerm) newErrors.paymentTerm = "Select payment term";

    if (!formData.language) newErrors.language = "Select language";

    if (!formData.document) newErrors.document = "Upload document required";
    else {
      const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
      if (!allowedTypes.includes(formData.document.type)) {
        newErrors.document = "Only PDF, JPG, PNG allowed";
      }

      if (formData.document.size > 2 * 1024 * 1024) {
        newErrors.document = "File size must be under 2MB";
      }
    }

    if (!formData.attention.trim())
      newErrors.attention = "Attention is required";

    if (!formData.country) newErrors.country = "Country required";

    if (!formData.addr1.trim()) newErrors.addr1 = "Address line 1 required";

    if (!formData.addr2.trim()) newErrors.addr2 = "Address line 2 required";

    if (!formData.city.trim()) newErrors.city = "City required";

    if (!formData.state) newErrors.state = "State required";

    if (!formData.pincode.trim()) newErrors.pincode = "Pincode required";
    else if (!/^[0-9]{6}$/.test(formData.pincode))
      newErrors.pincode = "Invalid pincode";

    if (!formData.phone.trim()) newErrors.phone = "Phone required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Invalid phone number";

    if (!formData.contactTitle) newErrors.contactTitle = "Select contact title";

    if (!formData.contactFirst.trim())
      newErrors.contactFirst = "Contact first name required";

    if (!formData.contactLast.trim())
      newErrors.contactLast = "Contact last name required";

    if (!formData.contactEmail.trim())
      newErrors.contactEmail = "Contact email required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.contactEmail))
      newErrors.contactEmail = "Invalid contact email";

    if (!formData.contactWorkPhone.trim())
      newErrors.contactWorkPhone = "Contact work phone required";
    else if (!/^[0-9]{10}$/.test(formData.contactWorkPhone))
      newErrors.contactWorkPhone = "Invalid work phone";

    if (!formData.contactMobile.trim())
      newErrors.contactMobile = "Contact mobile required";
    else if (!/^[0-9]{10}$/.test(formData.contactMobile))
      newErrors.contactMobile = "Mobile must be 10 digits";

    if (!formData.remarks.trim()) newErrors.remarks = "Remarks required";
    else if (formData.remarks.length < 10)
      newErrors.remarks = "Remarks must be at least 10 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const renderContent = () => {
    if (isNew) {
      return (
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

                <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col sm:flex-row gap-4">
                  <select
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full sm:w-44 ${
                      errors.title ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select</option>
                    <option>Mr.</option>
                    <option>Mrs.</option>
                    <option>Ms.</option>
                  </select>
                  {errors.title && (
                    <p className="text-red-500 text-xs mt-1">{errors.title}</p>
                  )}

                  <input
                    type="text"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full ${
                      errors.firstName ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.firstName}
                    </p>
                  )}

                  <input
                    type="text"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full ${
                      errors.lastName ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.lastName}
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
                    <p className="text-red-500 text-xs mt-1">
                      {errors.companyName}
                    </p>
                  )}
                  {field.label === "Email Address" && errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6">
                <label className="font-medium">Phone</label>

                <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col sm:flex-row gap-4">
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Work Phone"
                    value={formData.workPhone}
                    onChange={(e) => handleChange("workPhone", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full ${
                      errors.workPhone ? "border-red-500" : "border-gray-300"
                    }`}
                  />

                  {errors.workPhone && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.workPhone}
                    </p>
                  )}

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Mobile"
                    value={formData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    className={`border rounded-md px-3 py-2 w-full ${
                      errors.mobile ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.mobile && (
                    <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                  )}

                  <button
                    type="button"
                    onClick={() => setPopupSection("phone")}
                    className="flex items-center justify-center sm:justify-start gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap"
                  >
                    <span className="text-lg p-1 rounded leading-none border-2 border-[#9D3939]">
                      <i className="fa-solid fa-plus text-[#9D3939]"></i>
                    </span>
                    <span>Add More Fields</span>
                  </button>
                </div>
              </div>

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
              <div className="flex flex-wrap gap-8">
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
                                (field.label === "PAN" && errors.pan) ||
                                (field.label === "GST Number" && errors.gst) ||
                                (field.label === "Vendor Code Reg. No." &&
                                  errors.vendorCode) ||
                                (field.label === "Business License Num" &&
                                  errors.businessLicense) ||
                                (field.label === "Customer ID" &&
                                  errors.customerId)
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />

                            {field.label === "PAN" && errors.pan && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.pan}
                              </p>
                            )}
                            {field.label === "GST Number" && errors.gst && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.gst}
                              </p>
                            )}
                            {field.label === "Vendor Code Reg. No." &&
                              errors.vendorCode && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.vendorCode}
                                </p>
                              )}
                            {field.label === "Business License Num" &&
                              errors.businessLicense && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.businessLicense}
                                </p>
                              )}
                            {field.label === "Customer ID" &&
                              errors.customerId && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.customerId}
                                </p>
                              )}
                          </>
                        )}

                        {field.type === "select" && (
                          <>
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
                                (field.label === "Account Type" &&
                                  errors.accountType) ||
                                (field.label === "Payment Term" &&
                                  errors.paymentTerm) ||
                                (field.label === "Language" && errors.language)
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

                            {field.label === "Account Type" &&
                              errors.accountType && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.accountType}
                                </p>
                              )}
                            {field.label === "Payment Term" &&
                              errors.paymentTerm && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.paymentTerm}
                                </p>
                              )}
                            {field.label === "Language" && errors.language && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.language}
                              </p>
                            )}
                          </>
                        )}

                        {field.type === "file" && (
                          <div>
                            <label className="flex items-center gap-4 border rounded-md px-4 py-2 bg-white cursor-pointer hover:bg-gray-50 w-full sm:w-60 border-gray-400">
                              <i className="fa-solid fa-paperclip text-blue-600"></i>
                              <span className="text-sm text-gray-600">
                                Add Attachments
                              </span>
                              <input
                                type="file"
                                multiple
                                onChange={handleFileChange}
                                className="hidden"
                              />
                            </label>

                            {attachments && (
                <div className="mt-2 max-w-[60%]">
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
                        )}

                        {field.addMore && (
                          <button
                            onClick={() => setPopupSection("other")}
                            className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-red-50 transition whitespace-nowrap"
                          >
                            <span className="text-lg p-1 rounded leading-none border-2 border-[#9D3939]">
                              <i className="fa-solid fa-plus text-[#9D3939]"></i>
                            </span>
                            <span>Add More Fields</span>
                          </button>
                        )}
                      </div>
                    ))}
                    {otherCustomFields.map((field) => (
                      <div
                        key={field.id}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                      >
                        <label className="font-medium">{field.label}</label>

                        <input
                          type={field.type}
                          value={field.value}
                          placeholder={field.label}
                          onChange={(e) =>
                            setOtherCustomFields((prev) =>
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
                )}
              </div>

              <div className="flex flex-wrap gap-8">
                {activeTab === "address" && (
                  <div className="space-y-6">
                    {addressfield.map((field, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                      >
                        <label className="font-medium">{field.label}</label>

                        {field.type === "text" && (
                          <>
                            <input
                              type="text"
                              placeholder={field.placeholder}
                              value={
                                field.label === "Attention"
                                  ? formData.attention
                                  : field.label === "City"
                                    ? formData.city
                                    : field.label === "Pincode"
                                      ? formData.pincode
                                      : formData.phone
                              }
                              onChange={(e) =>
                                handleChange(
                                  field.label === "Attention"
                                    ? "attention"
                                    : field.label === "City"
                                      ? "city"
                                      : field.label === "Pincode"
                                        ? "pincode"
                                        : "phone",
                                  e.target.value,
                                )
                              }
                              className={`w-full border rounded-md px-3 py-2 ${
                                (field.label === "Attention" &&
                                  errors.attention) ||
                                (field.label === "City" && errors.city) ||
                                (field.label === "Pincode" && errors.pincode) ||
                                (field.label === "Phone" && errors.phone)
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {field.label === "Attention" &&
                              errors.attention && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.attention}
                                </p>
                              )}
                            {field.label === "City" && errors.city && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.city}
                              </p>
                            )}
                            {field.label === "Pincode" && errors.pincode && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.pincode}
                              </p>
                            )}
                            {field.label === "Phone" && errors.phone && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.phone}
                              </p>
                            )}
                          </>
                        )}

                        {/* {field.type === "select" && (
                              <>
                                <select
                                  value={
                                    field.label === "Country"
                                      ? formData.country
                                      : formData.state
                                  }
                                  onChange={(e) =>
                                    handleChange(
                                      field.label === "Country"
                                        ? "country"
                                        : "state",
                                      e.target.value,
                                    )
                                  }
                                  className={`w-full border rounded-md px-3 py-2 bg-white ${
                                    (field.label === "Country" &&
                                      errors.country) ||
                                    (field.label === "State" && errors.state)
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  }`}
                                >
                                  <option value="">Select {field.label}</option>
                                  {field.options?.map((opt, i) => (
                                    <option key={i} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                                {field.label === "Country" &&
                                  errors.country && (
                                    <p className="text-red-500 text-xs mt-1">
                                      {errors.country}
                                    </p>
                                  )}
                                {field.label === "State" && errors.state && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {errors.state}
                                  </p>
                                )}
                              </>
                            )} */}
                        {field.type === "select" && (
                          <>
                            {field.label === "Country" ? (
                              <select
                                value={formData.country}
                                onChange={(e) =>
                                  handleCountryChange(e.target.value)
                                }
                                className={`w-full border rounded-md px-3 py-2 bg-white ${
                                  errors.country
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                              >
                                <option value="">Select Country</option>
                                {countries.map((c) => (
                                  <option key={c.name} value={c.name}>
                                    {c.name}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <select
                                value={formData.state}
                                onChange={(e) =>
                                  handleChange("state", e.target.value)
                                }
                                className={`w-full border rounded-md px-3 py-2 bg-white ${
                                  errors.state
                                    ? "border-red-500"
                                    : "border-gray-300"
                                }`}
                                disabled={!formData.country} // optional: disable until country is selected
                              >
                                <option value="">Select State</option>
                                {states.map((s) => (
                                  <option key={s.name} value={s.name}>
                                    {s.name}
                                  </option>
                                ))}
                              </select>
                            )}

                            {field.label === "Country" && errors.country && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.country}
                              </p>
                            )}
                            {field.label === "State" && errors.state && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.state}
                              </p>
                            )}
                          </>
                        )}

                        {field.type === "textarea" && (
                          <>
                            <textarea
                              placeholder={field.placeholder}
                              rows={2}
                              value={
                                field.key === "addr1"
                                  ? formData.addr1
                                  : formData.addr2
                              }
                              onChange={(e) =>
                                handleChange(
                                  field.key === "addr1" ? "addr1" : "addr2",
                                  e.target.value,
                                )
                              }
                              className={`w-full border rounded-md px-3 py-2 resize-none ${
                                (field.key === "addr1" && errors.addr1) ||
                                (field.key === "addr2" && errors.addr2)
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {field.key === "addr1" && errors.addr1 && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.addr1}
                              </p>
                            )}
                            {field.key === "addr2" && errors.addr2 && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.addr2}
                              </p>
                            )}
                          </>
                        )}

                        {field.addMore && (
                          <button
                            onClick={() => setPopupSection("address")}
                            
                            className="flex items-center gap-2 py-2 px-3 rounded-md hover:bg-red-50 transition whitespace-nowrap"
                          >
                            <span className="text-lg p-1 rounded leading-none border-2 border-[#9D3939]">
                              <i className="fa-solid fa-plus text-[#9D3939]"></i>
                            </span>
                            <span>Add More Fields</span>
                          </button>
                        )}
                      </div>
                    ))}
                    {addressCustomFields.map((field) => (
                      <div
                        key={field.id}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                      >
                        <label className="font-medium">{field.label}</label>

                        <input
                          type={field.type}
                          value={field.value}
                          placeholder={field.label}
                          onChange={(e) =>
                            setAddressCustomFields((prev) =>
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
                )}
              </div>

              <div className="flex flex-wrap gap-8">
                {activeTab === "contact" && (
                  <div className="space-y-6">
                    {contactSections.map((section, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-12"
                      >
                        <label className="font-medium">{section.label}</label>

                        {section.type === "name-group" && (
                          <div className="flex flex-col sm:flex-row gap-4 lg:col-span-3">
                            {section.fields?.map((f, i) =>
                              f.type === "select" ? (
                                <div key={i} className="w-full sm:w-55">
                                  <select
                                    value={formData.contactTitle}
                                    onChange={(e) =>
                                      handleChange(
                                        "contactTitle",
                                        e.target.value,
                                      )
                                    }
                                    className={`border rounded-md px-3 py-2 w-full bg-white ${
                                      errors.contactTitle
                                        ? "border-red-500"
                                        : "border-gray-300"
                                    }`}
                                  >
                                    <option value="">Select</option>
                                    {f.options?.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                  {errors.contactTitle && (
                                    <p className="text-red-500 text-xs mt-1">
                                      {errors.contactTitle}
                                    </p>
                                  )}
                                </div>
                              ) : (
                                <div key={i} className="w-full">
                                  <input
                                    type="text"
                                    placeholder={f.placeholder}
                                    value={
                                      f.placeholder === "First name"
                                        ? formData.contactFirst
                                        : formData.contactLast
                                    }
                                    onChange={(e) =>
                                      handleChange(
                                        f.placeholder === "First name"
                                          ? "contactFirst"
                                          : "contactLast",
                                        e.target.value,
                                      )
                                    }
                                    className={`border rounded-md px-3 py-2 w-full ${
                                      (f.placeholder === "First name" &&
                                        errors.contactFirst) ||
                                      (f.placeholder === "Last name" &&
                                        errors.contactLast)
                                        ? "border-red-500"
                                        : "border-gray-300"
                                    }`}
                                  />
                                  {f.placeholder === "First name" &&
                                    errors.contactFirst && (
                                      <p className="text-red-500 text-xs mt-1">
                                        {errors.contactFirst}
                                      </p>
                                    )}
                                  {f.placeholder === "Last name" &&
                                    errors.contactLast && (
                                      <p className="text-red-500 text-xs mt-1">
                                        {errors.contactLast}
                                      </p>
                                    )}
                                </div>
                              ),
                            )}
                          </div>
                        )}

                        {section.type === "input" && (
                          <div className="col-span-1 sm:col-span-3">
                            <input
                              type={section.inputType || "text"}
                              placeholder={section.placeholder}
                              value={formData.contactEmail}
                              onChange={(e) =>
                                handleChange("contactEmail", e.target.value)
                              }
                              className={`w-full border rounded-md px-3 py-2 ${
                                errors.contactEmail
                                  ? "border-red-500"
                                  : "border-gray-300"
                              }`}
                            />
                            {errors.contactEmail && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.contactEmail}
                              </p>
                            )}
                          </div>
                        )}

                        {section.type === "phone-group" &&
                          section.fields?.map((f, i) => {
                            const phoneField =
                              f.placeholder === "Work Phone"
                                ? "contactWorkPhone"
                                : "contactMobile";
                            return (
                              <div
                                key={i}
                                className="relative w-full col-span-1 sm:col-span-1 lg:col-span-1"
                              >
                                <input
                                  type="text"
                                  placeholder={f.placeholder}
                                  value={formData[phoneField]}
                                  onChange={(e) =>
                                    handleChange(phoneField, e.target.value)
                                  }
                                  className={`w-full border rounded-md px-3 py-2 pr-10 ${
                                    (phoneField === "contactWorkPhone" &&
                                      errors.contactWorkPhone) ||
                                    (phoneField === "contactMobile" &&
                                      errors.contactMobile)
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  }`}
                                />
                                <i
                                  className={`fa-solid ${f.icon} absolute right-3 top-3 text-gray-400`}
                                ></i>
                                {phoneField === "contactWorkPhone" &&
                                  errors.contactWorkPhone && (
                                    <p className="text-red-500 text-xs mt-1">
                                      {errors.contactWorkPhone}
                                    </p>
                                  )}
                                {phoneField === "contactMobile" &&
                                  errors.contactMobile && (
                                    <p className="text-red-500 text-xs mt-1">
                                      {errors.contactMobile}
                                    </p>
                                  )}
                              </div>
                            );
                          })}
                      </div>
                    ))}
                     
                      {contactCustomFields.map((field) => (
                      <div
                        key={field.id}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
                      >
                        <label className="font-medium">{field.label}</label>

                        <input
                          type={field.type}
                          value={field.value}
                          placeholder={field.label}
                          onChange={(e) =>
                            setContactCustomFields((prev) =>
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

                    <div className="space-y-4 pt-2">
                      {/* <button onClick={handleAddcontact} className="flex items-center gap-2 cursor-pointer">
                            <span className="flex items-center justify-center w-5 h-5 border border-red-500 rounded text-red-500">
                              <i className="fa-solid fa-plus text-xs"></i>
                            </span>
                            <span className="text-gray-700 text-sm font-medium">
                              Add Another Contact
                            </span>
                          </button> */}

                      <button
                        onClick={() => setPopupSection("contact")}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <span className="flex items-center justify-center w-5 h-5 border-2 border-[#9D3939] rounded text-[#9D3939]">
                          <i className="fa-solid fa-plus text-xs "></i>
                        </span>
                        <span className="text-gray-700 text-sm font-medium">
                          Add More Fields
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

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
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 py-2 border-t border-b border-gray-100 mt-2">
                <button
                  onClick={() => {
                    if (validateForm()) {
                      console.log(formData);
                      alert("Client Saved Successfully");
                    }
                  }}
                  className="bg-blue-600 text-white px-6 py-1 cursor-pointer rounded-md hover:bg-blue-700 transition font-medium"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsNew(false)}
                  className="border border-gray-300 px-6 py-1 cursor-pointer rounded-md hover:bg-gray-50 transition text-gray-700"
                >
                  Cancel
                </button>
              </div>

              {popupSection && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                  <div className="bg-white w-[400px] rounded-lg shadow-lg p-6">
                    <h2 className="text-lg font-semibold mb-4">
                      Create Custom Field
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">
                          Field Name
                        </label>
                        <input
                          type="text"
                          value={newFieldLabel}
                          onChange={(e) => setNewFieldLabel(e.target.value)}
                          placeholder="Enter field name"
                          className="w-full border rounded-md px-3 py-2 mt-1 border-gray-300 focus:outline-none focus:ring-0 focus:border-gray-600"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">
                          Field Type
                        </label>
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
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        <div className="bg-white border border-gray-300 rounded-lg shadow">
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300">
            <h2 className="text-lg font-semibold">Client</h2>
            <div className="flex gap-5">
              <div>
                <button
                  onClick={() => setIsNew(true)}
                  className="bg-blue-500 px-4 py-1 rounded text-white"
                >
                  {" "}
                  <i className="fa-regular fa-square-plus"></i> New
                </button>
              </div>
              <div>
                <button className="bg-gray-300 text-gray p-1 pl-2 pr-2 rounded">
                  {" "}
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="min-w-[125%] sm:min-w-full text-sm border border-gray-300 border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-3">
                    <input type="checkbox" />
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Client Name
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Email Address
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Address
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Phone
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    PAN No.
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    GST No.
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Vendor Code
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left">
                    Multi - Contact No/Person
                  </th>
                </tr>
              </thead>

              <tbody>
                {clients.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="border border-gray-300 px-4 py-6 text-center text-gray-500"
                    >
                      No clients found
                    </td>
                  </tr>
                ) : (
                  clients.map((client) => (
                    <tr key={client.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        <input type="checkbox" />
                      </td>

                      <td className="border border-gray-300 px-4 py-3 text-blue-600 font-medium whitespace-nowrap">
                        {client.ClientName}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.EmailAddress}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.Address}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.Phone.toString().replace(
                          /(\d{5})(\d+)/,
                          "$1 $2",
                        )}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.PanNo}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.GstNo}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.VendorCode}
                      </td>

                      <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                        {client.ContactNo.toString().replace(
                          /(\d{5})(\d+)/,
                          "$1 $2",
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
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
