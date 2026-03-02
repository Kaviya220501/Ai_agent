import { useState,useEffect } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
type Errors = {
  [key: string]: string;
};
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
type CustomField = {
  id: number;
  label: string;
  type: "text" | "number" | "email";
  value: string;
  error?: string;
};
type Item = {
  id: string;   // 👈 ADD THIS
  poNo: string;
  description: string;
  unit: string;
  quantity: number;
  hsn: string;
};
export const Challenge = () => {
  const [saleOrdersOpen, setSaleOrdersOpen] = useState(true);
  const [page, setPage] = useState<"list" | "new">("list");
  const [form, setForm] = useState({
    POName: "",
    PONum: "",
    terms: "",
    projectName: "",
    ChallanNumber: "",
    ChallanDate: "",
    deliveryDate: "",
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
  const [fileName, setFileName] = useState("Attach a File")

  const [showBillEmail, setShowBillEmail] = useState(false);
const [showBillPan, setShowBillPan] = useState(false);
const [showShipEmail, setShowShipEmail] = useState(false);
const [showShipPan, setShowShipPan] = useState(false);
const [countries, setCountries] = useState<Country[]>([]);
  const validate = () => {
    const newErrors: Errors = {};

    if (!form.POName.trim()) newErrors.POName = "PO Name is required";
    if (!form.PONum.trim()) newErrors.PONum = "PO Number is required";
    if (!form.ChallanNumber)
      newErrors.ChallanNumber = "Challan Number is required";
   if (!form.ChallanDate)
  newErrors.ChallanDate = "Challan Date is required";

if (!form.deliveryDate)
  newErrors.deliveryDate = "Delivery Date is required";
    if (!form.terms) newErrors.terms = "Terms is required";
    //   if (!form.clientPONum.trim()) newErrors.clientPONum = "Client PO Number is required";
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

   if (showBillEmail) {
  if (!form.email?.trim())
    newErrors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(form.email))
    newErrors.email = "Invalid email";
}

if (showBillPan) {
  if (!form.pan?.trim())
    newErrors.pan = "PAN is required";
  else if (!/[A-Z]{5}[0-9]{4}[A-Z]{1}/.test(form.pan))
    newErrors.pan = "Invalid PAN format";
}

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
    if (showShipEmail && !form.shipEmail?.trim())
  newErrors.shipEmail = "Email is required";

if (showShipPan && !form.shipPan?.trim())
  newErrors.shipPan = "PAN is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = () => {
    if (!validate()) return;
    console.log("Invoice Data:", form);
    alert("Invoice Created Successfully");
  };
  const inputClass = (field: string) =>
    `border px-3 py-2 rounded w-full md:w-[330px] ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;
useEffect(() => {
  fetch("https://restcountries.com/v3.1/all?fields=name,idd,cca2")
    .then((res) => res.json())
    .then((data: ApiCountry[]) => {
      const formatted = data
        .map((c) => {
          const dial =
            (c.idd?.root || "") +
            (c.idd?.suffixes?.[0] || "");

          if (!dial) return null;

          return {
            name: c.name.common,
            dialCode: dial,
            iso2: c.cca2,
          };
        })
        .filter((c): c is Country => c !== null)
        .sort((a, b) => a.name.localeCompare(b.name));

      setCountries(formatted);
    })
    .catch((err) => console.error(err));
}, []);

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  const { name, value } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]: value,
  }));

  setErrors((prev) => ({
    ...prev,
    [name]: "",
  }));
};

const getPhoneMaxLength = (countryName: string) => {
  if (countryName === "India") return 10;
  if (countryName === "United States") return 10;
  if (countryName === "United Kingdom") return 10;
  if (countryName === "Australia") return 9;

  return 15;
};
const [customFields, setCustomFields] = useState<CustomField[]>([]);
 
const [popupSection, setPopupSection] = useState<"customField" | null>(null);
 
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

  setCustomFields((prev) => [...prev, newField]);

  // Reset
  setNewFieldLabel("");
  setNewFieldType("text");
  setPopupSection(null);
};
 
 const handleAddItem = () => {
    const newItem: Item = {
      id: crypto.randomUUID(),
      poNo: generatePo(),
      description: "Enter Description",
      unit: "Enter Unit",
      quantity: 0,
      hsn: "Enter HSN",
    };

    setItems((prev) => [...prev, newItem]);
  };
const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
const handleDescriptionChange = (value: string) => {
  if (selectedIndex === null) return;

  const updated = [...items];
  updated[selectedIndex].description = value;
  setItems(updated);
  setDescriptionBox(value);
};
const generatePo = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
const [items, setItems] = useState<Item[]>([
  {
    id: crypto.randomUUID(),   // 🔥 ADD THIS
    poNo: generatePo(),
    description: "Wired Cable",
    unit: "Pcs",
    quantity: 2,
    hsn: "62139010",
  },
]);

const [descriptionBox, setDescriptionBox] = useState("");
 const handleDuplicate = (index: number) => {
  const newItem = { ...items[index] };
  setItems([...items, newItem]);
};
const [showTermsPopup, setShowTermsPopup] = useState(false);
const [showNotesPopup, setShowNotesPopup] = useState(false);
const [notes, setNotes] = useState("");
const [tempNotes, setTempNotes] = useState("");

const updateItem = <K extends keyof Item>(
  index: number,
  field: K,
  value: Item[K]
) => {
  setItems((prev) => {
    const updated = [...prev];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    const item = updated[index];

    const quantity = Number(item.quantity) || 0;

    return updated;
  });
};
const [editingCell, setEditingCell] = useState<{
  row: number;
  field: keyof Item;
} | null>(null);

const [agreeTerms, setAgreeTerms] = useState(false);


     const renderContent = () => {
  if (page === "list") {
    return (
      <div
        className="flex justify-between items-center px-6 py-4
                border border-gray-200 rounded-t-lg bg-white"
      >
        <h2 className="text-lg font-semibold ">
          All Sales Orders{" "}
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
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 w-full sm:w-auto justify-center"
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
          <h2 className="-mx-4 sm:-mx-6 px-4 sm:px-6 pb-3 mb-6 text-xl sm:text-2xl font-semibold border-b border-gray-200">
            Create Delivery Challan
          </h2>
        )}

        <div className="space-y-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">PO Name</label>
              <div className="flex flex-col w-full md:w-[330px]">
                <div className="flex w-full">
                  <select
                    name="POName"
                    value={form.POName}
                    onChange={handleChange}
                    className={`border px-3 py-2 rounded w-full md:w-[330px]
          ${errors.terms ? "border-red-500" : "border-gray-300"}`}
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

                {errors.POName && (
                  <p className="text-red-500 text-sm mt-1">{errors.POName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">PO Number</label>
              <div>
                <input
                  name="PONum"
                  value={form.PONum}
                  onChange={handleChange}
                  className={`border px-3 py-2 rounded w-full md:w-[330px]
        ${errors.PONum ? "border-red-500" : "border-gray-300"}`}
                  placeholder="PO Number"
                />

                {errors.PONum && (
                  <p className="text-red-500 text-sm mt-1">{errors.PONum}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Project Name</label>
              <div>
                <input
                  name="projectName"
                  value={form.projectName}
                  onChange={handleChange}
                  className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                  placeholder="Enter Project Name"
                />
                {errors.projectName && (
                  <p className="text-red-500 text-sm">{errors.projectName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Challan Number</label>
              <div>
                <input
                  type="number"
                  name="ChallanNumber"
                  value={form.ChallanNumber}
                  onChange={handleChange}
                  placeholder="Challan Number"
                  className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                />
                {errors.ChallanNumber && (
                  <p className="text-red-500 text-sm">{errors.ChallanNumber}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Challan Date</label>
              <div>
                <input
                  type="date"
                  name="ChallanDate"
                  value={form.ChallanDate}
                  onChange={handleChange}
                  className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                />
                {errors.ChallanDate && (
                  <p className="text-red-500 text-sm">{errors.ChallanDate}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-[220px_1fr] gap-2 items-center max-[770px]:grid-cols-1">
                <label className="font-medium">Delivery Challan Date</label>

                <div>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={form.deliveryDate}
                    onChange={handleChange}
                    className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                  />

                  {errors.deliveryDate && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.deliveryDate}
                    </p>
                  )}
                </div>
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
          f.id === field.id ? { ...f, value: e.target.value } : f
        )
      )
    }
    className={`border px-3 py-2 rounded w-full md:w-[330px] ${
      field.error ? "border-red-500" : "border-gray-300"
    }`}
  />

  {field.error && (
    <p className="text-red-500 text-sm mt-1">{field.error}</p>
  )}
</div>
  </div>
))}
 
          </div>

          <div className="pt-6">
            <button
  type="button"
  onClick={() => setPopupSection("customField")}
 className="flex items-center gap-2 text-black-600 font-medium"
>
  <i className="fa-regular fa-square-plus text-red-800"></i>
  Add New Item
</button>
          </div>
           {popupSection === "customField" &&  (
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
 

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
              <h3 className="text-lg font-semibold mb-4">
                Delivery By{" "}
                <span className="text-gray-400 font-normal">Your Details</span>
              </h3>

             <div className="space-y-5">

  {/* Country */}
  <div>
    <select
      name="billCountry"
      value={form.billCountry}
      onChange={handleChange}
      className={`w-full border-b py-2 outline-none bg-gray-100
        ${errors.billCountry ? "border-red-500" : "border-gray-300"}`}
    >
      <option value="">Select Country</option>
      {countries.map((c) => (
        <option key={c.iso2} value={c.name}>
          {c.name}
        </option>
      ))}
    </select>

    {errors.billCountry && (
      <p className="text-red-500 text-sm mt-1">
        {errors.billCountry}
      </p>
    )}
  </div>

  {/* Business */}
  <input
    name="billBusiness"
    value={form.billBusiness}
    onChange={handleChange}
    className="w-full border-b border-gray-300 py-2 outline-none"
    placeholder="Your Business Name"
  />
  {errors.billBusiness && (
    <p className="text-red-500 text-sm">{errors.billBusiness}</p>
  )}

  {/* Phone */}
  <div className="flex gap-3 border-b border-gray-300 py-2">
    <span>
      {countries.find(c => c.name === form.billCountry)?.dialCode || "+__"}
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

  {/* Address */}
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

  {/* City + Postal */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <input
        name="billCity"
        value={form.billCity}
        onChange={handleChange}
        className="border-b border-gray-300 py-2 outline-none w-full"
        placeholder="City"
      />
      {errors.billCity && (
        <p className="text-red-500 text-sm">{errors.billCity}</p>
      )}
    </div>

    <div>
      <input
        name="billPostal"
        value={form.billPostal}
        onChange={handleChange}
        className="border-b border-gray-300 py-2 outline-none w-full"
        placeholder="Postal Code"
      />
      {errors.billPostal && (
        <p className="text-red-500 text-sm">{errors.billPostal}</p>
      )}
    </div>
  </div>

  {/* State */}
  <input
    name="billState"
    value={form.billState}
    onChange={handleChange}
    className="w-full border-b border-gray-300 py-2 outline-none"
    placeholder="State"
  />
  {errors.billState && (
    <p className="text-red-500 text-sm">{errors.billState}</p>
  )}

  {/* Email + PAN Toggle Section */}
  <div className="w-full mt-4">

    <div className="flex flex-col gap-4 mb-4">
      {showBillEmail && (
        <div>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border-b border-gray-300 py-2 outline-none"
            placeholder="Enter Email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>
      )}

      {showBillPan && (
        <div>
          <input
            name="pan"
            value={form.pan}
            onChange={(e) =>
              setForm({ ...form, pan: e.target.value.toUpperCase() })
            }
            maxLength={10}
            className="w-full border-b border-gray-300 py-2 outline-none"
            placeholder="Enter PAN"
          />
          {errors.pan && (
            <p className="text-red-500 text-sm">{errors.pan}</p>
          )}
        </div>
      )}
    </div>

    <div className="flex gap-6">
      {!showBillEmail && (
        <button
          type="button"
          onClick={() => setShowBillEmail(true)}
          className="flex items-center gap-2 text-black"
        >
          <i className="fa-regular fa-envelope text-blue-700"></i>
          Add Email
        </button>
      )}

      {!showBillPan && (
        <button
          type="button"
          onClick={() => setShowBillPan(true)}
          className="flex items-center gap-2 text-black"
        >
          <i className="fa-regular fa-square-plus text-blue-700"></i>
          Add PAN
        </button>
      )}
    </div>

  </div>
</div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
              <h3 className="text-lg font-semibold mb-4">
                Delivery To{" "}
                <span className="text-gray-400 font-normal">
                  Client’s Details
                </span>
              </h3>

              <div className="space-y-5">

  {/* Country */}
  <div>
    <select
      name="shipCountry"
      value={form.shipCountry}
      onChange={handleChange}
      className={`w-full border-b py-2 outline-none
        ${errors.shipCountry ? "border-red-500" : "border-gray-300"}`}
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

  {/* Business */}
  <input
    name="shipBusiness"
    value={form.shipBusiness}
    onChange={handleChange}
    className="w-full border-b border-gray-300 py-2 outline-none"
    placeholder="Client Business Name"
  />
  {errors.shipBusiness && (
    <p className="text-red-500 text-sm">{errors.shipBusiness}</p>
  )}

  {/* Phone */}
  <div className="flex gap-3 border-b border-gray-300 py-2">
    <span>
      {countries.find(c => c.name === form.shipCountry)?.dialCode || "+__"}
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

  {/* Address */}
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

  {/* City + Postal */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <input
        name="shipCity"
        value={form.shipCity}
        onChange={handleChange}
        className="border-b border-gray-300 py-2 outline-none w-full"
        placeholder="City"
      />
      {errors.shipCity && (
        <p className="text-red-500 text-sm">{errors.shipCity}</p>
      )}
    </div>

    <div>
      <input
        name="shipPostal"
        value={form.shipPostal}
        onChange={handleChange}
        className="border-b border-gray-300 py-2 outline-none w-full"
        placeholder="Postal Code"
      />
      {errors.shipPostal && (
        <p className="text-red-500 text-sm">{errors.shipPostal}</p>
      )}
    </div>
  </div>

  {/* State */}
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

  {/* Email + PAN Toggle */}
  <div className="w-full mt-4">

    <div className="flex flex-col gap-4 mb-4">
      {showShipEmail && (
        <div>
          <input
            name="shipEmail"
            value={form.shipEmail}
            onChange={handleChange}
            className="w-full border-b border-gray-300 py-2 outline-none"
            placeholder="Enter Email"
          />
          {errors.shipEmail && (
            <p className="text-red-500 text-sm">{errors.shipEmail}</p>
          )}
        </div>
      )}

      {showShipPan && (
        <div>
          <input
            name="shipPan"
            value={form.shipPan}
            onChange={(e) =>
              setForm({ ...form, shipPan: e.target.value.toUpperCase() })
            }
            maxLength={10}
            className="w-full border-b border-gray-300 py-2 outline-none"
            placeholder="Enter PAN"
          />
          {errors.shipPan && (
            <p className="text-red-500 text-sm">{errors.shipPan}</p>
          )}
        </div>
      )}
    </div>

    <div className="flex gap-6">
      {!showShipEmail && (
        <button
          type="button"
          onClick={() => setShowShipEmail(true)}
          className="flex items-center gap-2 text-black"
        >
          <i className="fa-regular fa-envelope text-blue-700"></i>
          Add Email
        </button>
      )}

      {!showShipPan && (
        <button
          type="button"
          onClick={() => setShowShipPan(true)}
          className="flex items-center gap-2 text-black"
        >
          <i className="fa-regular fa-square-plus text-blue-700"></i>
          Add PAN
        </button>
      )}
    </div>

  </div>
</div>
            </div>
          </div>
        </div>

        <div className="mt-10 border rounded overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-6 bg-blue-600 text-white text-sm font-medium px-4 py-3">
              <div>PO No.</div>
              <div className="col-span-2">Description</div>
              <div>Unit</div>
              <div>Quantity</div>
              <div>HSN/SAC</div>
            </div>

        {items.map((item, index) => (
  <div
  key={item.id}
  onClick={() => {
    setSelectedIndex(index);
    setDescriptionBox(item.description);
  }}
  className={`grid grid-cols-6 gap-2 px-4 py-4 text-sm border-t items-center cursor-pointer ${
    selectedIndex === index ? "bg-blue-50" : ""
  }`}
>
    <div>{item.poNo}</div>

    {/* Description */}
    <div className="col-span-2">
      {editingCell?.row === index &&
      editingCell.field === "description" ? (
        <input
          value={item.description}
          onChange={(e) =>
            updateItem(index, "description", e.target.value)
          }
          onBlur={() => setEditingCell(null)}
          className="border p-1 w-full"
          autoFocus
        />
      ) : (
        <div
          onClick={() =>
            setEditingCell({ row: index, field: "description" })
          }
          className="cursor-pointer"
        >
          {item.description}
        </div>
      )}
    </div>

    {/* Unit */}
    <div>
      {editingCell?.row === index &&
      editingCell.field === "unit" ? (
        <input
          value={item.unit}
          onChange={(e) =>
            updateItem(index, "unit", e.target.value)
          }
          onBlur={() => setEditingCell(null)}
          className="border p-1 w-full"
          autoFocus
        />
      ) : (
        <div
          onClick={() =>
            setEditingCell({ row: index, field: "unit" })
          }
          className="cursor-pointer"
        >
          {item.unit}
        </div>
      )}
    </div>

    {/* Quantity */}
    <div>
      {editingCell?.row === index &&
      editingCell.field === "quantity" ? (
        <input
          type="number"
          value={item.quantity}
          onChange={(e) =>
            updateItem(index, "quantity", Number(e.target.value))
          }
          onBlur={() => setEditingCell(null)}
          className="border p-1 w-full"
          autoFocus
        />
      ) : (
        <div
          onClick={() =>
            setEditingCell({ row: index, field: "quantity" })
          }
          className="cursor-pointer"
        >
          {item.quantity}
        </div>
      )}
    </div>

    {/* HSN */}
    <div>
      {editingCell?.row === index &&
      editingCell.field === "hsn" ? (
        <input
          value={item.hsn}
          onChange={(e) =>
            updateItem(index, "hsn", e.target.value)
          }
          onBlur={() => setEditingCell(null)}
          className="border p-1 w-full"
          autoFocus
        />
      ) : (
        <div
          onClick={() =>
            setEditingCell({ row: index, field: "hsn" })
          }
          className="cursor-pointer"
        >
          {item.hsn}
        </div>
      )}
    </div>

    
  </div>
))}

            <div className="p-4 bg-gray-50 flex justify-between items-start gap-6">
              <textarea
  value={descriptionBox}
  onChange={(e) => handleDescriptionChange(e.target.value)}
  className="border p-3 rounded sm:w-1/2 md:w-1/3 text-sm"
  placeholder="Enter Description"
/>
       <button
                onClick={() => handleDuplicate(items.length - 1)}
                className="flex items-center gap-2 text-gray-700"
              >
                Duplicate
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 border-2 border-dashed border-gray-300 rounded p-1 text-center">
          <button onClick={handleAddItem} className="flex items-center gap-2 mx-auto text-black-600 font-medium">
            <i className="fa-regular fa-square-plus text-red-800"></i> Add New
            Item
          </button>
        </div>

         <div className="flex flex-col sm:flex-row justify-around gap-4 mt-10">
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
        <h2 className="text-xl font-semibold">Terms & Conditions</h2>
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
          These Terms and Conditions, together with our Privacy Policy and any other applicable policies, constitute a legally binding agreement between <strong>Trionova Technologies Private Limited Company</strong> and user.
        </p>

        <p>
          By accessing our website or using any of our Services, you acknowledge that you have read, understood, and agreed to comply with these Terms.
        </p>

        <h3 className="font-semibold mt-4">1. Eligibility and User Responsibilities</h3>
        <p>
          To access or use our Services, you must provide accurate and up-to-date information.
        </p>

        <h3 className="font-semibold mt-4">2. Service Usage and Limitations</h3>
        <p>
          Information provided is for general informational purposes only.
        </p>

        <h3 className="font-semibold mt-4">3. Intellectual Property</h3>
        <p>
          All content and materials are the exclusive property of Trionova Technologies Pvt Ltd.
        </p>

        <h3 className="font-semibold mt-4">4. Third-Party Links</h3>
        <p>
          We are not responsible for third-party websites linked from our platform.
        </p>

        <h3 className="font-semibold mt-4">5. Payments and Refunds</h3>
        <p>
          Refunds will be processed as per specific Service policies.
        </p>

        <h3 className="font-semibold mt-4">6. Disclaimer and Limitation of Liability</h3>
        <p>
          We disclaim liability for any errors or damages arising from use of our Services.
        </p>

        <h3 className="font-semibold mt-4">7. Governing Law and Jurisdiction</h3>
        <p>
          These Terms shall be governed by the laws of India. Jurisdiction: Chennai, Tamil Nadu.
        </p>

        <h3 className="font-semibold mt-4">8. Contact Information</h3>
        <p>
          For any queries, contact us through the details provided on our website.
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
            agreeTerms ? "bg-blue-600" : "bg-gray-400 cursor-not-allowed"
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

        <div className="flex justify-center mt-8 gap-10">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-8 py-3 rounded"
          >
            Create Challan
          </button>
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
}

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
};
