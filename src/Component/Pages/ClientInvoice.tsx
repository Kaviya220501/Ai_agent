import { useState, useEffect } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import logo from "../../assets/logo.jpeg";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import "../../App.css";
type Errors = {
  [key: string]: string;
};
type CustomField = {
  id: number;
  label: string;
  type: "text" | "number" | "email";
  value: string;
  error?: string;
};

[useState];
export const ClientInvoice = () => {
  const [saleOrdersOpen, setSaleOrdersOpen] = useState(true);
  const [page, setPage] = useState<"list" | "new">("list");
  const [form, setForm] = useState({
    clientName: "",
    clientPONum: "",
    terms: "",
    projectName: "",
    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",
    billBusiness: "",
    billPhone: "",
    billCountry: "Select Country",
    billGSTIN: "",
    billAddress: "",
    billCity: "",
    billPostal: "",
    billState: "",
    email: "",
    pan: "",
    gstin: "",
    shipCountry: "",
    shipBusiness: "",
    shipPhone: "",
    shipAddress: "",
    shipCity: "",
    shipPostal: "",
    shipState: "",
    shipEmail: "",
    shipPan: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [fileName, setFileName] = useState("Attach a File");
  const [showShareModal, setShowShareModal] = useState(false);

  const handleWhatsAppShare = async () => {
    await handleGenerateInvoice();

    const message = `Invoice ${form.invoiceNumber} from Trionova Technologies. Please find attached PDF.`;

    const whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    setShowShareModal(false);
  };

  const handleEmailShare = async () => {
    await handleGenerateInvoice();

    const subject = `Invoice ${form.invoiceNumber}`;
    const body = `Please find attached invoice ${form.invoiceNumber}.`;

    const mailURL = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailURL;

    setShowShareModal(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors: Errors = {};

    if (!form.clientName.trim())
      newErrors.clientName = "Client Name is required";
    if (!form.projectName.trim())
      newErrors.projectName = "Project Name is required";
    if (!form.invoiceNumber)
      newErrors.invoiceNumber = "Invoice Number is required";
    if (!form.invoiceDate) newErrors.invoiceDate = "Invoice Date is required";
    if (!form.dueDate) newErrors.dueDate = "Due Date is required";
    if (!form.terms) newErrors.terms = "Terms is required";
    if (!form.clientPONum.trim())
      newErrors.clientPONum = "Client PO Number is required";
    if (!form.billBusiness.trim())
      newErrors.billBusiness = "Business name is required";
    if (!form.billPhone.trim())
      newErrors.billPhone = "Phone number is required";
    if (!form.billBusiness.trim())
      newErrors.billBusiness = "Business name is required";

    if (!/^\d{10}$/.test(form.billPhone))
      newErrors.billPhone = "Enter valid 10-digit phone number";

    if (!form.billAddress.trim()) newErrors.billAddress = "Address is required";

    if (!form.billCity.trim()) newErrors.billCity = "City is required";

    if (!form.billPostal.trim())
      newErrors.billPostal = "Postal code is required";

    if (!form.billState.trim()) newErrors.billState = "State is required";

    if (!form.shipBusiness.trim())
      newErrors.shipBusiness = "Client business name is required";

    if (!/^\d{10}$/.test(form.shipPhone))
      newErrors.shipPhone = "Enter valid 10-digit phone number";

    if (!form.shipAddress.trim()) newErrors.shipAddress = "Address is required";
    if (!form.shipCountry) {
      newErrors.shipCountry = "Country is required";
    }
    if (!form.billCountry) {
      newErrors.billCountry = "Billing country is required";
    }
    if (showBillEmail) {
      if (!form.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.email))
        newErrors.email = "Invalid email";
    }

    if (showBillPan) {
      if (!form.pan.trim()) newErrors.pan = "PAN is required";
      else if (!/[A-Z]{5}[0-9]{4}[A-Z]{1}/.test(form.pan))
        newErrors.pan = "Invalid PAN format";
    }

    // Ship To
    if (showShipEmail) {
      if (!form.shipEmail.trim()) newErrors.shipEmail = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.shipEmail))
        newErrors.shipEmail = "Invalid email";
    }

    if (showShipPan) {
      if (!form.shipPan.trim()) newErrors.shipPan = "PAN is required";
      else if (!/[A-Z]{5}[0-9]{4}[A-Z]{1}/.test(form.shipPan))
        newErrors.shipPan = "Invalid PAN format";
    }

    if (!form.shipCity.trim()) newErrors.shipCity = "City is required";

    if (!form.shipPostal.trim())
      newErrors.shipPostal = "Postal code is required";

    if (!form.shipState.trim()) newErrors.shipState = "State is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = () => {
    if (!validate()) return;
    console.log("Invoice Data:", form);
    alert("Invoice Created Successfully");
  };

  type Item = {
    poNo: string;
    description: string;
    unit: string;
    quantity: number;
    hsn: string;
    cgst: number;
    sgst: number;
    rate: number;
    amount: number;
  };

  const generatePo = () =>
    Math.floor(1000000 + Math.random() * 9000000).toString();

  const [items, setItems] = useState<Item[]>([
    {
      poNo: generatePo(),
      description: "Wired Cable",
      unit: "Pcs",
      quantity: 2,
      hsn: "62139010",
      cgst: 6,
      sgst: 6,
      rate: 3258,
      amount: 7297.92,
    },
  ]);

  const [editingCell, setEditingCell] = useState<{
    row: number;
    field: keyof Item;
  } | null>(null);

  const handleRemove = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleAddItem = () => {
    const newItem: Item = {
      poNo: generatePo(),
      description: "Enter Description",
      unit: "Enter Unit",
      quantity: 0,
      hsn: "Enter HSN",
      cgst: 0,
      sgst: 0,
      rate: 0,
      amount: 0,
    };

    setItems([...items, newItem]);
  };
  const handleDuplicate = (index: number) => {
    const newItem = { ...items[index] };
    setItems([...items, newItem]);
  };
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [descriptionBox, setDescriptionBox] = useState("");

  const handleDescriptionChange = (value: string) => {
    if (selectedIndex === null) return;

    const updated = [...items];
    updated[selectedIndex].description = value;
    setItems(updated);
    setDescriptionBox(value);
  };

  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

  const totalCGST = items.reduce(
    (sum, item) => sum + (item.amount * item.cgst) / 100,
    0,
  );

  const totalSGST = items.reduce(
    (sum, item) => sum + (item.amount * item.sgst) / 100,
    0,
  );

  const grandTotal = totalAmount + totalCGST + totalSGST;

  const updateItem = <K extends keyof Item>(
    index: number,
    field: K,
    value: Item[K],
  ) => {
    const updatedItems = [...items];

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    const item = updatedItems[index];
    item.amount = item.quantity * item.rate;

    setItems(updatedItems);
  };

  const [showBillEmail, setShowBillEmail] = useState(false);
  const [showBillPan, setShowBillPan] = useState(false);

  const [showShipEmail, setShowShipEmail] = useState(false);
  const [showShipPan, setShowShipPan] = useState(false);

  type Country = {
    name: string;
    dialCode: string;
    iso2: string;
  };
  type ApiCountry = {
    name: { common: string };
    idd?: {
      root?: string;
      suffixes?: string[];
    };
    cca2: string;
  };
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,idd,cca2")
      .then((res) => res.json())
      .then((data: ApiCountry[]) => {
        const formatted = data
          .map((c) => {
            const dial = (c.idd?.root || "") + (c.idd?.suffixes?.[0] || "");

            if (!dial) return null;

            return {
              name: c.name.common,
              dialCode: dial,
              iso2: c.cca2,
            } as Country;
          })
          .filter((c): c is Country => c !== null)
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name));

        setCountries(formatted);
      })
      .catch((err) => console.error(err));
  }, []);

  const [currencies, setCurrencies] = useState<
    { code: string; name: string; symbol: string }[]
  >([]);

  const [selectedCurrency, setSelectedCurrency] = useState<{
    code: string;
    symbol: string;
  } | null>(null);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=currencies")
      .then((res) => res.json())
      .then((data) => {
        const currencyMap = new Map();

        data.forEach((country: any) => {
          if (country.currencies) {
            Object.entries(country.currencies).forEach(
              ([code, details]: any) => {
                currencyMap.set(code, {
                  code,
                  name: details.name,
                  symbol: details.symbol || "",
                });
              },
            );
          }
        });

        const uniqueCurrencies = Array.from(currencyMap.values()).sort((a, b) =>
          a.name.localeCompare(b.name),
        );

        setCurrencies(uniqueCurrencies);
      });
  }, []);

  const getPhoneMaxLength = (countryName: string) => {
    if (countryName === "India") return 10;

    if (countryName === "United States") return 10;
    if (countryName === "United Kingdom") return 10;
    if (countryName === "Australia") return 9;

    return 15;
  };

  const [showGSTPopup, setShowGSTPopup] = useState(false);
  const [gstValue, setGstValue] = useState("");

  const applyGST = () => {
    const totalGST = Number(gstValue);

    if (!totalGST || totalGST < 0) return;

    const halfGST = totalGST / 2;

    const updatedItems = items.map((item) => ({
      ...item,
      cgst: halfGST,
      sgst: halfGST,
    }));

    setItems(updatedItems);
    setShowGSTPopup(false);
    setGstValue("");
  };

  const [showTermsPopup, setShowTermsPopup] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showNotesPopup, setShowNotesPopup] = useState(false);
  const [notes, setNotes] = useState("");
  const [tempNotes, setTempNotes] = useState("");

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

  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const [showAdjustment, setShowAdjustment] = useState(false);
  const [discount, setDiscount] = useState("");
  const [discountType, setDiscountType] = useState("%");
  const [adjustment, setAdjustment] = useState("");
  const discountNumber = Number(discount) || 0;
  const adjustmentNumber = Number(adjustment) || 0;

  const discountValue =
    discountType === "%" ? (grandTotal * discountNumber) / 100 : discountNumber;
  const finalTotal = grandTotal - discountValue + adjustmentNumber;

  const handleGenerateInvoice = () => {
    setInvoices([...invoices, form]); 
    window.print();
  };

const [invoices, setInvoices] = useState<any[]>([]);

 const handleExportExcel = () => {
  if (!form.invoiceNumber) {
    alert("Please generate invoice first");
    return;
  }

  const invoiceData = [
    {
      "Client Name": form.clientName,
      "Project Name": form.projectName,
      "Invoice Number": form.invoiceNumber,
      "Invoice Date": form.invoiceDate,
      Terms: form.terms,
      "Due Date": form.dueDate,
    },
  ];

  const worksheet = XLSX.utils.json_to_sheet(invoiceData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Invoice Data");

  XLSX.writeFile(workbook, `Invoice_${form.invoiceNumber}.xlsx`);
};

  const renderContent = () => {
    if (page === "list") {
      return (
        <div
          className="flex justify-between items-center px-6 py-4
                border border-gray-200 rounded-t-lg bg-white"
        >
          <h2 className="text-lg font-semibold ">
            All Invoice{" "}
            <i
              className={`fa-solid ${
                saleOrdersOpen ? "fa-chevron-down" : "fa-chevron-up"
              } text-blue-600 cursor-pointer`}
              onClick={() => setSaleOrdersOpen(!saleOrdersOpen)}
            />
          </h2>

          <div className="flex gap-5">
            <div className="flex gap-5">
              <div>
                <button
                  onClick={() => setPage("new")}
                  className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
                >
                  <i className="fa-regular fa-square-plus" />
                  New
                </button>{" "}
              </div>
              <div>
                <button className="bg-gray-300 text-gray px-4 py-2 rounded">
                  {" "}
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className=" min-h-screen">
        <div
          className={`flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-6 py-4 gap-3 ${
            page === "new" ? "hidden" : ""
          }`}
        >
          {" "}
          <h2 className="text-lg font-semibold">All Sales Orders</h2>
          <div className="flex gap-5">
            <button
              onClick={() => setPage("new")}
              className="bg-blue-600 text-white px-4 py-2 rounded  flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <i className="fa-regular fa-square-plus" />
              New
            </button>

            <button
              onClick={() => setPage("new")}
              className="bg-gray-200 text-xl text-black px-2 py-2 rounded flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <i className="fa-solid fa-ellipsis"></i>
            </button>
          </div>
        </div>

        <div className="bg-white mx-3 sm:mx-6 my-4 p-4 sm:p-6 border border-gray-200 rounded shadow-sm overflow-x-hidden">
          {page === "new" && (
            <h2 className="no-print -mx-4 sm:-mx-6 px-4 sm:px-6 pb-3 mb-6 text-xl sm:text-2xl font-semibold border-b border-gray-200">
              Client New Invoice
            </h2>
          )}
          <div className="pdf-only flex justify-between items-start p-6 border-b border-gray-400">
            <div>
              <img src={logo} alt="Company Logo" className="h-24 pb-2" />
              <p className="font-semibold text-lg">
                Trionova Technologies Pvt Ltd
              </p>
              <p className="text-sm text-gray-600">
                No.128, 2nd Floor, 2nd Street, Shanthi Nagar,
              </p>
              <p className="text-sm text-gray-600">
                Chromepet, Chennai, Tamil Nadu, India
              </p>
              <p className="text-sm text-gray-600">GSTIN: 33AALCT3667N1ZP</p>
            </div>

            <div className="text-right">
              <h1 className="text-2xl font-bold">TAX INVOICE</h1>
              <p className="text-sm">Invoice No: {form.invoiceNumber}</p>
              <p className="text-sm">Date: {form.invoiceDate}</p>
            </div>
          </div>

          <div className=" space-y-6">
            <div className="no-print space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Client Name</label>
                <div className="flex flex-col w-full md:w-[330px]">
                  <div className="flex w-full">
                    <select
                      name="terms"
                      value={form.clientName}
                       onChange={(e) =>
    setForm({ ...form, clientName: e.target.value })
  }
                      className={`border px-3 py-2 rounded-l w-full md:w-[330px] ${
                        errors.terms ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select Name</option>
                      <option value="Due on Receipt">Due on Receipt</option>
                      <option value="Net 15">Net 15</option>
                      <option value="Net 30">Net 30</option>
                    </select>

                    <button
                      type="button"
                      className="bg-blue-600 text-white px-4 rounded-r-md"
                    >
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                  </div>

                  {errors.clientName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.clientName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Client PO Num</label>
                <div>
                  <input
                    name="clientPONum"
                    value={form.clientPONum}
                    onChange={(e) =>
    setForm({ ...form, clientPONum: e.target.value })
  }
                    className={`border px-3 py-2 rounded w-full md:w-[330px]
        ${errors.clientPONum ? "border-red-500" : "border-gray-300"}`}
                    placeholder="Client PO Num"
                  />

                  {errors.clientPONum && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.clientPONum}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Project Name</label>
                <div>
                  <input
                    name="projectName"
                    value={form.projectName}
                    onChange={(e) =>
    setForm({ ...form, projectName: e.target.value })
  }
                    className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                    placeholder="Enter Project Name"
                  />
                  {errors.projectName && (
                    <p className="text-red-500 text-sm">{errors.projectName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Invoice Number</label>
                <div>
                  <input
                    type="number"
                    name="invoiceNumber"
                    value={form.invoiceNumber}
                    onChange={(e) =>
    setForm({ ...form, invoiceNumber: e.target.value })
  }
                    placeholder="Invoice Number"
                    className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                  />
                  {errors.invoiceNumber && (
                    <p className="text-red-500 text-sm">
                      {errors.invoiceNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Invoice Date</label>
                <div>
                  <input
                    type="date"
                    name="invoiceDate"
                    value={form.invoiceDate}
                    onChange={(e) =>
    setForm({ ...form, invoiceDate: e.target.value })
  }
                    className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                  />
                  {errors.invoiceDate && (
                    <p className="text-red-500 text-sm">{errors.invoiceDate}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid grid-cols-[220px_1fr] gap-2 items-center max-[770px]:grid-cols-1">
                  <label className="font-medium">Terms</label>

                  <div>
                    <select
                      name="terms"
                      value={form.terms}
                      onChange={(e) =>
    setForm({ ...form, terms: e.target.value })
  }
                      className={`border px-3 py-2 rounded w-full md:w-[330px]
          ${errors.terms ? "border-red-500" : "border-gray-300"}`}
                    >
                      <option value="">Select Terms</option>
                      <option value="Due on Receipt">Due on Receipt</option>
                      <option value="Net 15">Net 15</option>
                      <option value="Net 30">Net 30</option>
                    </select>

                    {errors.terms && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.terms}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-[220px_1fr] gap-2 items-center max-[770px]:grid-cols-1">
                  <label className="font-medium">Due Date</label>

                  <div>
                    <input
                      type="date"
                      name="dueDate"
                      value={form.dueDate}
                      onChange={(e) =>
    setForm({ ...form, dueDate: e.target.value })
  }
                      className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                    />

                    {errors.dueDate && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.dueDate}
                      </p>
                    )}
                  </div>
                </div>
                {customFields.map((field) => (
                  <div
                    key={field.id}
                    className="grid grid-cols-[220px_1fr] gap-2 items-center max-[770px]:grid-cols-1 mt-3"
                  >
                    <label className="font-medium">{field.label}</label>

                    <div>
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
                        className={`border px-3 py-2 rounded w-full md:w-[330px] ${
                          field.error ? "border-red-500" : "border-gray-300"
                        }`}
                      />

                      {field.error && (
                        <p className="text-red-500 text-sm mt-1">
                          {field.error}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="no-print pt-6">
              <button
                onClick={() => setPopupSection("other")}
                className="flex items-center gap-2 font-medium"
              >
                <i className="fa-regular fa-square-plus text-red-800"></i>
                Add New Item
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
                <h3 className="text-lg font-semibold mb-4">
                  Billed To{" "}
                  <span className="text-gray-400 font-normal">
                    Your Details
                  </span>
                </h3>

                <div className="space-y-5">
                  <div className="flex gap-3 border-b border-gray-300">
                    <select
                      name="billCountry"
                      value={form.billCountry}
                      onChange={handleChange}
                      className="w-full py-2"
                    >
                      <option value="">Select Country</option>
                      {countries.map((c) => (
                        <option key={c.iso2} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    name="billBusiness"
                    value={form.billBusiness}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Your Business Name"
                  />
                  {errors.billBusiness && (
                    <p className="text-red-500 text-sm">
                      {errors.billBusiness}
                    </p>
                  )}
                  <div className="flex gap-3 border-b border-gray-300 py-2">
                    <span>
                      {countries.find((c) => c.name === form.billCountry)
                        ?.dialCode || "+__"}
                    </span>

                    <input
                      name="billPhone"
                      value={form.billPhone}
                      maxLength={getPhoneMaxLength(form.billCountry)}
                      onChange={(e) => {
                        const numbersOnly = e.target.value.replace(/\D/g, "");
                        const maxLength = getPhoneMaxLength(form.billCountry);

                        setForm({
                          ...form,
                          billPhone: numbersOnly.slice(0, maxLength),
                        });
                      }}
                      className="flex-1 outline-none"
                      placeholder="Phone Number"
                    />
                  </div>
                  {errors.billPhone && (
                    <p className="text-red-500 text-sm">{errors.billPhone}</p>
                  )}
                  <input
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Your GSTIN (optional)"
                  />
                  <input
                    name="billAddress"
                    value={form.billAddress}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Address"
                  />
                  {errors.billAddress && (
                    <p className="text-red-500 text-sm">{errors.billAddress}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        name="billCity"
                        value={form.billCity}
                        onChange={handleChange}
                        className="w-full border-b border-gray-300 py-2 outline-none"
                        placeholder="City"
                      />
                      {errors.billCity && (
                        <p className="mt-1 text-red-500 text-sm">
                          {errors.billCity}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        name="billPostal"
                        value={form.billPostal}
                        onChange={handleChange}
                        className="w-full border-b border-gray-300 py-2 outline-none"
                        placeholder="Postal Code"
                      />
                      {errors.billPostal && (
                        <p className="mt-1 text-red-500 text-sm">
                          {errors.billPostal}
                        </p>
                      )}
                    </div>
                  </div>
                  <input
                    name="billState"
                    value={form.billState}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none mb-4"
                    placeholder="State"
                  />
                  {errors.billState && (
                    <p className="text-red-500 text-sm">{errors.billState}</p>
                  )}{" "}
                </div>
                <div className="w-full mb-4">
                  <div className="flex flex-col gap-4 mb-4">
                    {showBillEmail && (
                      <div className="flex flex-col">
                        <input
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full border-b border-gray-300 py-2 outline-none text-sm sm:text-base"
                          placeholder="Enter Email"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    )}

                    {showBillPan && (
                      <div className="flex flex-col">
                        <input
                          name="pan"
                          value={form.pan}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              pan: e.target.value.toUpperCase(),
                            })
                          }
                          className="w-full border-b border-gray-300 py-2 outline-none text-sm sm:text-base"
                          placeholder="Enter PAN"
                          maxLength={10}
                        />
                        {errors.pan && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.pan}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    {!showBillEmail && (
                      <button
                        type="button"
                        onClick={() => setShowBillEmail(true)}
                        className="no-print flex items-center gap-2 text-black text-sm sm:text-base"
                      >
                        <i className="fa-regular fa-envelope text-xl sm:text-2xl text-blue-700"></i>
                        Add Email
                      </button>
                    )}

                    {!showBillPan && (
                      <button
                        type="button"
                        onClick={() => setShowBillPan(true)}
                        className="no-print flex items-center gap-2 text-black text-sm sm:text-base"
                      >
                        <i className="fa-regular fa-square-plus text-xl sm:text-2xl text-blue-700"></i>
                        Add PAN
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
                <h3 className="text-lg font-semibold mb-4">
                  Ship To{" "}
                  <span className="text-gray-400 font-normal">
                    Client’s Details
                  </span>
                </h3>

                <div className="space-y-5">
                  <div>
                    <select
                      name="shipCountry"
                      value={form.shipCountry}
                      onChange={handleChange}
                      className="w-full border-b  border-gray-300 py-2 outline-none"
                    >
                      <option value="">Select Country</option>
                      {countries.map((c) => (
                        <option key={c.iso2} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>

                    {errors.shipCountry && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.shipCountry}
                      </p>
                    )}
                  </div>

                  <input
                    name="shipBusiness"
                    value={form.shipBusiness}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Client Business Name"
                  />
                  {errors.shipBusiness && (
                    <p className="text-red-500 text-sm">
                      {errors.shipBusiness}
                    </p>
                  )}

                  <div className="flex gap-3 border-b border-gray-300 py-2">
                    <span>
                      {countries.find((c) => c.name === form.shipCountry)
                        ?.dialCode || "+__"}
                    </span>

                    <input
                      name="shipPhone"
                      value={form.shipPhone}
                      maxLength={getPhoneMaxLength(form.shipCountry)}
                      onChange={(e) => {
                        const numbersOnly = e.target.value.replace(/\D/g, "");
                        const maxLength = getPhoneMaxLength(form.shipCountry);

                        setForm({
                          ...form,
                          shipPhone: numbersOnly.slice(0, maxLength),
                        });
                      }}
                      className="flex-1 outline-none"
                      placeholder="Phone Number"
                    />
                  </div>
                  {errors.shipPhone && (
                    <p className="text-red-500 text-sm">{errors.shipPhone}</p>
                  )}

                  <input
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Vendor GSTIN (optional)"
                  />

                  <input
                    name="shipAddress"
                    value={form.shipAddress}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="Address"
                  />
                  {errors.shipAddress && (
                    <p className="text-red-500 text-sm">{errors.shipAddress}</p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        name="shipCity"
                        value={form.shipCity}
                        onChange={handleChange}
                        className="w-full border-b border-gray-300 py-2 outline-none"
                        placeholder="City"
                      />
                      {errors.shipCity && (
                        <p className="text-red-500 text-sm">
                          {errors.shipCity}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        name="shipPostal"
                        value={form.shipPostal}
                        onChange={handleChange}
                        className="w-full border-b border-gray-300 py-2 outline-none"
                        placeholder="Postal Code"
                      />
                      {errors.shipPostal && (
                        <p className="text-red-500 text-sm">
                          {errors.shipPostal}
                        </p>
                      )}
                    </div>
                  </div>

                  <input
                    name="shipState"
                    value={form.shipState}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="State"
                  />
                  {errors.shipState && (
                    <p className="text-red-500 text-sm">{errors.shipState}</p>
                  )}
                  <div className="w-full">
                    <div className="flex flex-col gap-4 mb-4">
                      {showShipEmail && (
                        <div>
                          <input
                            name="shipEmail"
                            value={form.shipEmail || ""}
                            onChange={handleChange}
                            className="w-full border-b border-gray-300 py-2 outline-none text-sm sm:text-base"
                            placeholder="Enter Email"
                          />
                          {errors.shipEmail && (
                            <p className="text-red-500 text-sm">
                              {errors.shipEmail}
                            </p>
                          )}
                        </div>
                      )}

                      {showShipPan && (
                        <div>
                          <input
                            name="shipPan"
                            value={form.shipPan || ""}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                shipPan: e.target.value.toUpperCase(),
                              })
                            }
                            className="w-full border-b border-gray-300 py-2 outline-none text-sm sm:text-base"
                            placeholder="Enter PAN"
                            maxLength={10}
                          />
                          {errors.shipPan && (
                            <p className="text-red-500 text-sm">
                              {errors.shipPan}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      {!showShipEmail && (
                        <button
                          type="button"
                          onClick={() => setShowShipEmail(true)}
                          className="no-print flex items-center gap-2 text-black text-sm sm:text-base"
                        >
                          <i className="fa-regular fa-envelope text-xl sm:text-2xl text-blue-700"></i>
                          Add Email
                        </button>
                      )}

                      {!showShipPan && (
                        <button
                          type="button"
                          onClick={() => setShowShipPan(true)}
                          className="no-print flex items-center gap-2 text-black text-sm sm:text-base"
                        >
                          <i className="fa-regular fa-square-plus text-xl sm:text-2xl text-blue-700"></i>
                          Add PAN
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="no-print grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <button
                type="button"
                onClick={() => setShowGSTPopup(true)}
                className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-lg px-6 py-2"
              >
                <span className="text-blue-600 text-xl">%</span>
                Edit GST
              </button>
              {showGSTPopup && (
                <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
                    <h2 className="text-lg font-semibold mb-4">Enter GST %</h2>

                    <input
                      type="number"
                      value={gstValue}
                      onChange={(e) => setGstValue(e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 outline-none"
                      placeholder="Enter GST (e.g. 18)"
                    />

                    <div className="flex justify-end gap-3 mt-4">
                      <button
                        onClick={() => setShowGSTPopup(false)}
                        className="px-4 py-1 border rounded"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={() => applyGST()}
                        className="px-4 py-1 bg-blue-600 text-white rounded"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center w-full border border-gray-300 rounded-lg px-6 py-2">
                <span className="mr-6 font-medium">Currency </span>
                <select
                  className="flex-1 outline-none"
                  onChange={(e) => {
                    const currency = currencies.find(
                      (c) => c.code === e.target.value,
                    );
                    setSelectedCurrency(currency || null);
                  }}
                >
                  <option value="">Select Currency</option>
                  {currencies.map((currency) => (
                    <option key={currency.code} value={currency.code}>
                      {currency.name} ({currency.code}
                      {currency.symbol ? `, ${currency.symbol}` : ""})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="invoice-print mt-10 border rounded overflow-hidden">
            <div className="overflow-x-auto hide-scrollbar">
              <div className="grid grid-cols-11 min-w-full bg-blue-600 text-white text-sm font-medium px-7 py-3">
                <div>PO No.</div>
                <div className="col-span-2">Description</div>
                <div>Unit</div>
                <div>Quantity</div>
                <div>HSN/SAC</div>
                <div>CGST</div>
                <div>SGST</div>
                <div>Rate</div>
                <div>Amount</div>
                <div></div>
              </div>

              {items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-11 min-w-full gap-2 px-7 py-3 text-sm border-t items-center"
                >
                  <div>{item.poNo}</div>

                  {(
                    [
                      "description",
                      "unit",
                      "quantity",
                      "hsn",
                      "cgst",
                      "sgst",
                      "rate",
                    ] as (keyof Item)[]
                  ).map((field) => {
                    const isEditing =
                      editingCell?.row === index &&
                      editingCell?.field === field;

                    const isNumberField =
                      field === "quantity" ||
                      field === "cgst" ||
                      field === "sgst" ||
                      field === "rate";

                    const isDescription = field === "description";

                    return isEditing ? (
                      <input
                        key={field}
                        autoFocus
                        type={isNumberField ? "number" : "text"}
                        className={`py-1 border border-blue-500 rounded outline-none w-full ${
                          isDescription ? "col-span-2" : ""
                        }`}
                        value={item[field]}
                        onChange={(e) =>
                          updateItem(
                            index,
                            field,
                            isNumberField
                              ? Number(e.target.value)
                              : e.target.value,
                          )
                        }
                        onBlur={() => setEditingCell(null)}
                      />
                    ) : (
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingCell({ row: index, field});
                        }}
                        className={`cursor-pointer ${
        isDescription ? "col-span-2" : ""
      }`}
                      >
                        {field === "rate"
                          ? `${selectedCurrency?.symbol || "₹"} ${item[field]}`
                          : field === "cgst" || field === "sgst"
                            ? `${item[field]}%`
                            : item[field]}
                      </div>
                    );
                  })}

                  <div className="font-medium">
                    {selectedCurrency?.symbol || "₹"} {item.amount.toFixed(2)}
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={() => handleRemove(index)}
                      className="no-print text-red-600 hover:text-red-400 text-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
              <textarea
                value={descriptionBox}
                onChange={(e) => handleDescriptionChange(e.target.value)}
                className="border p-3 rounded w-full md:w-1/2 text-sm"
                placeholder="Enter Description"
              />

              <button
                onClick={() => handleDuplicate(items.length - 1)}
                className="no-print flex items-center gap-2 text-gray-700"
              >
                Duplicate
              </button>
            </div>
          </div>

          <div className="no-print mt-6 border-2 border-dashed border-gray-300 rounded p-1 text-center">
            <button
              onClick={handleAddItem}
              className="flex items-center gap-2 mx-auto text-black-600 font-medium"
            >
              <i className="fa-regular fa-square-plus text-red-800"></i> Add New
              Item
            </button>
          </div>

          <div className="invoice-print flex flex-col lg:flex-row justify-end pt-10 gap-8">
            <div className="w-full lg:w-[420px] rounded-lg p-4 sm:p-6 bg-white shadow-sm">
              <div
                onClick={() => setShowAdjustment(!showAdjustment)}
                className="no-print flex justify-center mb-6 cursor-pointer"
              >
                <p className="flex items-center gap-2">
                  <i className="fa-regular fa-square-plus text-red-800"></i>
                  Add Discount / Additional Charges
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                <p>Amount</p>
                <p className="text-right">
                  {`${selectedCurrency?.symbol || "₹"} ${totalAmount.toFixed(2)}`}
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                <p>CGST</p>
                <p className="text-right">
                  {`${selectedCurrency?.symbol || "₹"} ${totalCGST.toFixed(2)}`}
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-6">
                <p>SGST</p>
                <p className="text-right">
                  {`${selectedCurrency?.symbol || "₹"} ${totalSGST.toFixed(2)}`}
                </p>
                <span />
              </div>
              {showAdjustment && (
                <>
                  {/* Discount */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_auto] gap-3 sm:gap-4 items-center mb-4">
                    <p className="text-sm sm:text-base">Add Discount</p>

                    <div className="flex border rounded overflow-hidden w-full">
                      <input
                        type="number"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        className="w-full px-3 py-2 outline-none bg-white"
                      />
                      <select
                        value={discountType}
                        onChange={(e) => setDiscountType(e.target.value)}
                        className="px-3 py-2 bg-gray-200 outline-none"
                      >
                        <option value="%">%</option>
                        <option value="₹">₹</option>
                      </select>
                    </div>

                    <p className="text-right text-gray-500 text-sm sm:text-base">
                      ₹{discountValue.toFixed(2)}
                    </p>
                  </div>

                  {/* Additional Charges */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_auto] gap-3 sm:gap-4 items-center mb-6">
                    <p className="text-sm sm:text-base">Additional Charges</p>

                    <input
                      type="number"
                      value={adjustment}
                      onChange={(e) => setAdjustment(e.target.value)}
                      className="w-full border rounded px-3 py-2 outline-none bg-white"
                    />

                    <span className="hidden sm:block" />
                  </div>
                </>
              )}

              <hr className="my-4" />

              <div className="flex justify-between">
                <p className="font-semibold text-lg">Total INR</p>
                <p className="font-semibold text-lg">
                  {`${selectedCurrency?.symbol || "₹"} ${finalTotal.toFixed(2)}`}
                </p>
              </div>
            </div>
          </div>

          <div className="no-print flex flex-col sm:flex-row justify-around gap-4 mt-10">
            <button
              type="button"
              onClick={() => setShowTermsPopup(true)}
              className="flex items-center justify-center gap-2 border rounded px-6 py-1 w-full sm:w-auto"
            >
              <i className="fa-solid fa-clipboard-list text-blue-500"></i>
              Terms and Conditions
            </button>

            {showTermsPopup && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg p-6 relative">
                  <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-xl font-semibold">
                      Terms & Conditions
                    </h2>
                    <button
                      onClick={() => setShowTermsPopup(false)}
                      className="text-gray-500 hover:text-red-500 text-xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="max-h-[400px] overflow-y-auto text-sm text-gray-700 space-y-4 pr-2">
                    <p className="font-medium">
                      Last Updated: 23-01-2026 | 12:25:41
                    </p>

                    <p>
                      These Terms and Conditions, together with our Privacy
                      Policy and any other applicable policies, constitute a
                      legally binding agreement between{" "}
                      <strong>
                        Trionova Technologies Private Limited Company
                      </strong>{" "}
                      and user.
                    </p>

                    <p>
                      By accessing our website or using any of our Services, you
                      acknowledge that you have read, understood, and agreed to
                      comply with these Terms.
                    </p>

                    <h3 className="font-semibold mt-4">
                      1. Eligibility and User Responsibilities
                    </h3>
                    <p>
                      To access or use our Services, you must provide accurate
                      and up-to-date information.
                    </p>

                    <h3 className="font-semibold mt-4">
                      2. Service Usage and Limitations
                    </h3>
                    <p>
                      Information provided is for general informational purposes
                      only.
                    </p>

                    <h3 className="font-semibold mt-4">
                      3. Intellectual Property
                    </h3>
                    <p>
                      All content and materials are the exclusive property of
                      Trionova Technologies Pvt Ltd.
                    </p>

                    <h3 className="font-semibold mt-4">4. Third-Party Links</h3>
                    <p>
                      We are not responsible for third-party websites linked
                      from our platform.
                    </p>

                    <h3 className="font-semibold mt-4">
                      5. Payments and Refunds
                    </h3>
                    <p>
                      Refunds will be processed as per specific Service
                      policies.
                    </p>

                    <h3 className="font-semibold mt-4">
                      6. Disclaimer and Limitation of Liability
                    </h3>
                    <p>
                      We disclaim liability for any errors or damages arising
                      from use of our Services.
                    </p>

                    <h3 className="font-semibold mt-4">
                      7. Governing Law and Jurisdiction
                    </h3>
                    <p>
                      These Terms shall be governed by the laws of India.
                      Jurisdiction: Chennai, Tamil Nadu.
                    </p>

                    <h3 className="font-semibold mt-4">
                      8. Contact Information
                    </h3>
                    <p>
                      For any queries, contact us through the details provided
                      on our website.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-6">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <label className="text-sm">
                      I agree to the Terms and Conditions
                    </label>
                  </div>

                  <div className="flex justify-end gap-3 mt-6">
                    <button
                      onClick={() => setShowTermsPopup(false)}
                      className="px-4 py-2 border rounded"
                    >
                      Cancel
                    </button>

                    <button
                      disabled={!agreeTerms}
                      onClick={() => {
                        setShowTermsPopup(false);
                      }}
                      className={`px-4 py-2 rounded text-white ${
                        agreeTerms
                          ? "bg-blue-600"
                          : "bg-gray-400 cursor-not-allowed"
                      }`}
                    >
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setTempNotes(notes);
                setShowNotesPopup(true);
              }}
              className="flex items-center justify-center gap-2 border rounded px-6 py-1 w-full sm:w-auto"
            >
              <i className="fa-solid fa-pen-to-square text-blue-500"></i>
              Add Notes
            </button>

            {showNotesPopup && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white w-full max-w-xl rounded-lg shadow-lg p-6">
                  {/* Header */}
                  <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-lg font-semibold">Add Notes</h2>
                    <button
                      onClick={() => setShowNotesPopup(false)}
                      className="text-gray-500 hover:text-red-500 text-xl"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Textarea */}
                  <textarea
                    value={tempNotes}
                    onChange={(e) => setTempNotes(e.target.value)}
                    rows={6}
                    className="w-full border rounded p-3 outline-none resize-none"
                    placeholder="Enter your notes here..."
                  />

                  {/* Footer */}
                  <div className="flex justify-end gap-3 mt-4">
                    <button
                      onClick={() => setShowNotesPopup(false)}
                      className="px-4 py-2 border rounded"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => {
                        setNotes(tempNotes);
                        setShowNotesPopup(false);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button className="flex items-center justify-center gap-2 border rounded px-6 py-1 w-full sm:w-auto">
              <i className="fa-solid fa-table-list text-blue-500"></i> Select
              Template
            </button>

            <label className="flex items-center justify-center border rounded px-6 py-1 cursor-pointer">
              <i className="fa-solid fa-paperclip text-blue-500 pr-2"></i>
              {fileName}

              <input
                type="file"
                className="hidden"
                onChange={(e) =>
                  setFileName(e.target.files?.[0]?.name || "Upload File")
                }
              />
            </label>
          </div>

          <div className="no-print flex flex-col  sm:flex-row justify-center mt-8 gap-10">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-8 py-3 rounded"
            >
              Create Invoice
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              className="bg-blue-600 text-white px-8 py-3 rounded"
            >
              Generate Invoice
            </button>
            {showShareModal && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
                  <h2 className="text-lg font-semibold mb-4 text-center">
                    Share Invoice
                  </h2>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => {
                        handleGenerateInvoice();
                        setShowShareModal(false);
                      }}
                      className="bg-blue-600 text-white py-2 rounded"
                    >
                      <i className="fa-solid fa-cloud-arrow-down text-white text-xl"/>
                      {" "}
                      Download PDF
                    </button>

                    <button
                      onClick={handleWhatsAppShare}
                      className="bg-green-600 text-white py-2 rounded"
                    >
                      <i className="fa-brands fa-whatsapp text-white text-xl"/>
                      {" "}
                      Share on WhatsApp
                    </button>

                    <button
                      onClick={handleEmailShare}
                      className="bg-gray-800 text-white py-2 rounded"
                    >
                      <i className="fa-regular fa-envelope text-white text-xl"/>
                      {" "}
                      Send via Email
                    </button>

                    <button
  onClick={() => {
    handleExportExcel();
    setShowShareModal(false);
  }}
  className="bg-blue-600 text-white py-2 rounded"
>
  <i className="fa-solid fa-file-export text-white text-xl"></i>{" "}
  Export Excel
</button>
                  </div>

                  <button
                    onClick={() => setShowShareModal(false)}
                    className="mt-4 text-sm text-gray-500 w-full"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            <button
              onClick={() => setPage("list")}
              className="border px-6 py-3 rounded w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex  min-h-screen bg-gray-100">
      <div className="no-print">
        <Sidebar />
      </div>

      <div className=" flex-1 flex flex-col">
        <div className="no-print">
          <TopBar />
        </div>

        <div className="flex-1 p-6 bg-gray-100">{renderContent()}</div>
      </div>
    </div>
  );
};
