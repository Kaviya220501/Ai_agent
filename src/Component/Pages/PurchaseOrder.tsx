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


export const PurchaseOrder = () => {
  const [saleOrdersOpen, setSaleOrdersOpen] = useState(true);
  const [page, setPage] = useState<"list" | "new">("list");
  const [form, setForm] = useState({
  workType: "",
  purchaseOrderNum: "",
  clientPONumber: "",
  clientPODate: "",
  projectDetail: "",
  addDescription: "",
  purchaseOrderDate: "",
  deliveryDate: "",
  paymentTerms: "",
  sgst: false,
  cgst: false,
  igst: false,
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

  const [items, setItems] = useState<Item[]>([
  {
    poNo: "3289765",
    description: "Wired Cable",
    unit: "Pcs",
    quantity: 2,
    hsn: "62139010",
    cgst: 6,
    sgst: 6,
    rate: 3258,
    amount: 3258,
  },
]);

  const [errors, setErrors] = useState<Errors>({});
  const [fileName, setFileName] = useState("Add Attachments");
  const [showBillEmail, setShowBillEmail] = useState(false);
const [showBillPan, setShowBillPan] = useState(false);
const [showShipEmail, setShowShipEmail] = useState(false);
const [showShipPan, setShowShipPan] = useState(false);
const [countries, setCountries] = useState<Country[]>([]);
  const validate = () => {
    const newErrors: Errors = {};

     if (!form.workType)
    newErrors.workType = "Work type is required";

  if (!form.purchaseOrderNum.trim())
    newErrors.purchaseOrderNum = "Sales order number is required";

  if (!form.clientPONumber.trim())
    newErrors.clientPONumber = "Client PO number is required";

  if (!form.clientPODate)
    newErrors.clientPODate = "Client PO date is required";

    if (!form.projectDetail.trim()) {
    newErrors.projectDetail = "Project detail is required";
  }
    if (!form.addDescription.trim()) {
    newErrors.addDescription = "Description is required";
  }
  
  if (!form.purchaseOrderDate)
    newErrors.salesOrderDate = "Sales order date is required";

  if (!form.deliveryDate)
    newErrors.expectedShipmentDate =
      "Expected shipment date is required";

  if (!form.paymentTerms)
    newErrors.paymentTerms = "Payment terms is required";

  if (!form.sgst && !form.cgst && !form.igst)
    newErrors.tax = "Select at least one GST option";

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
    if (!form.shipCity.trim()) newErrors.shipCity = "City is required";

    if (!form.shipPostal.trim())
      newErrors.shipPostal = "Postal code is required";
    
   if (!form.shipState.trim()) newErrors.shipState = "State is required";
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
// ✅ BILL EMAIL VALIDATION
if (showBillEmail) {
  if (!form.email?.trim())
    newErrors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(form.email))
    newErrors.email = "Invalid email format";
}

// ✅ BILL PAN VALIDATION
if (showBillPan) {
  if (!form.pan?.trim())
    newErrors.pan = "PAN is required";
  else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan))
    newErrors.pan = "Invalid PAN format";
}
// ✅ SHIP EMAIL
if (showShipEmail) {
  if (!form.shipEmail?.trim())
    newErrors.shipEmail = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(form.shipEmail))
    newErrors.shipEmail = "Invalid email format";
}

// ✅ SHIP PAN
if (showShipPan) {
  if (!form.shipPan?.trim())
    newErrors.shipPan = "PAN is required";
  else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.shipPan))
    newErrors.shipPan = "Invalid PAN format";
}

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = () => {
    if (!validate()) return;
    console.log("Invoice Data:", form);
    alert("Invoice Created Successfully");
  };
 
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
  const renderContent = () => {
    if (page === "list") {
      return (
        <div
          className="flex justify-between items-center px-6 py-4
                border border-gray-200 rounded-t-lg bg-white"
        >
          <h2 className="text-lg font-semibold ">
            Purchase Order {" "}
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
            <h2 className="-mx-4 sm:-mx-6 px-4 sm:px-6 pb-3 mb-6 text-xl sm:text-2xl font-semibold border-b border-gray-200">
              New Purchase Order
            </h2>
          )}

          <div className="space-y-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Work Type</label>

  <div>
    <select
      name="workType"
      value={form.workType}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    >
      <option value="">Select</option>
      <option value="Wiring & Panel">Wiring & Panel</option>
    </select>

    {errors.workType && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.workType}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Purchase Order Number</label>

  <div>
    <input
      name="purchaseOrderNum"
      value={form.purchaseOrderNum}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="SO-601"
    />

    {errors.purchaseOrderNum && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.purchaseOrderNum}
      </p>
    )}
  </div>
</div>


             <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Client PO Number</label>

  <div>
    <input
      name="clientPONumber"
      value={form.clientPONumber}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="CPO-2211"
    />

    {errors.clientPONumber && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.clientPONumber}
      </p>
    )}
  </div>
</div>


  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Project Detail</label>

  <div>
    <input
      name="projectDetail"
      value={form.projectDetail}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="Enter Project Detail"
    />
     {errors.projectDetail && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.projectDetail}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Purchase Order Date</label>

  <div>
    <input
      type="date"
      name="purchaseOrderDate"
      value={form.purchaseOrderDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.purchaseOrderDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.purchaseOrderDate}
      </p>
    )}
  </div>
</div>

             <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Delivery Date</label>

  <div>
    <input
      type="date"
      name="deliveryDate"
      value={form.deliveryDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.deliveryDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.deliveryDate}
      </p>
    )}
  </div>
</div>

  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Payment Terms</label>

  <div>
    <select
      name="paymentTerms"
      value={form.paymentTerms}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    >
      <option value="">Select</option>
      <option value="Due on Receipt">Due on Receipt</option>
    </select>

    {errors.paymentTerms && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.paymentTerms}
      </p>
    )}
  </div>
</div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">GST</label>

  <div>
    <div className="flex flex-wrap gap-3">
      <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
        <input
          type="checkbox"
          name="sgst"
          checked={form.sgst}
          onChange={handleChange}
        />
        <span>SGST</span>
      </label>

      <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
        <input
          type="checkbox"
          name="cgst"
          checked={form.cgst}
          onChange={handleChange}
          className="w-5 h-5"
        />
        <span>CGST</span>
      </label>

      <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
        <input
          type="checkbox"
          name="igst"
          checked={form.igst}
          onChange={handleChange}
          className="w-5 h-5"
        />
        <span>IGST</span>
      </label>
    </div>

    {errors.tax && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.tax}
      </p>
    )}
  </div>
  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Add Description</label>

  <div>
    <input
      name="addDescription"
      value={form.addDescription}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-5 rounded"
      placeholder="Description"
    />
     {errors.addDescription && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.addDescription}
      </p>
    )}
  </div>
</div>
</div>
            </div>

            <div className="pt-6">
              <button className="flex items-center gap-2 font-medium">
                <i className="fa-regular fa-square-plus text-red-800 text-2xl"></i>
                Add New Item
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
                <h3 className="text-lg font-semibold mb-4">
                  Order By{" "}
                  <span className="text-gray-400 font-normal">
                    Your Details
                  </span>
                </h3>

                <div className="space-y-5">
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
                    className="w-full border-b border-gray-300 py-2 outline-none"
                    placeholder="State"
                  />
                  {errors.billState && (
                    <p className="text-red-500 text-sm">{errors.billState}</p>
                  )}{" "}
                </div>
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

              <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
                <h3 className="text-lg font-semibold mb-4">
                  Blll To{" "}
                  <span className="text-gray-400 font-normal">
                    Vendor Details
                  </span>
                </h3>

                <div className="space-y-5">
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
                    <p className="text-red-500 text-sm">{errors.shipCity}</p>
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
                    <p className="text-red-500 text-sm">{errors.shipPostal}</p>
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
             <div className="pt-6">
              <button className="flex items-center gap-2 font-medium">
                <i className="fa-regular fa-square-plus text-red-800 text-2xl"></i>
                Add New Item
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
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
                <select className="flex-1 outline-none">
                  <option>Indian Rupee (INR, ₹)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-10 border rounded overflow-x-auto">
            <div className="min-w-[900px]">
              <div className="grid grid-cols-10 bg-blue-600 text-white text-sm font-medium px-4 py-3">
                <div>PO No.</div>
                <div className="col-span-2">Description</div>
                <div>Unit</div>
                <div>Quantity</div>
                <div>HSN/SAC</div>
                <div>CGST</div>
                <div>SGST</div>
                <div>Rate</div>
                <div>Amount</div>
              </div>

              <div className="grid grid-cols-10 gap-2 px-4 py-4 text-sm border-t items-center">
                <div>3289765</div>
                <div className="col-span-2">Wired Cable</div>
                <div>Pcs</div>
                <div>2</div>
                <div>62139010</div>
                <div>6%</div>
                <div>6%</div>
                <div>₹3,258</div>
                <div>₹3,258</div>
              </div>

              <div className="p-4 bg-gray-50 flex justify-between items-start gap-6">
                <textarea
                  className="border p-3 rounded sm:w-1/2 md:w-1/3  text-sm"
                  placeholder="Enter Description"
                />
                <button className="flex items-center gap-2 text-gray-700 mt-2">
                  <i className="fa-regular fa-clone"></i> Duplicate
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 border-2 border-dashed border-gray-300 rounded p-4 text-center">
            <button className="flex items-center gap-2 mx-auto text-black-600 font-medium">
              <i className="fa-regular fa-square-plus text-red-800"></i> Add New
              Item
            </button>
          </div>
          <div className="flex flex-col lg:flex-row justify-end pt-10 gap-8">
            <div className="w-full lg:w-[420px] rounded-lg p-4 sm:p-6">
              <div className="flex justify-center mb-6">
                <p>
                  <i className="fa-regular fa-square-plus text-red-800"></i> Add
                  Discount/Additional Charges
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                <p>Amount</p>
                <p className="text-right">₹144.00</p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                <p>CGST</p>
                <p className="text-right">₹12.96</p>
              </div>

              <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-6">
                <p>SGST</p>
                <p className="text-right">₹12.96</p>

                <span />
              </div>

              <hr className="my-4" />

              <div className="flex justify-between">
                <p className="font-semibold text-lg">Total INR</p>
                <p className="font-semibold text-lg">₹169.92</p>
              </div>
            </div>
          </div>
          <div className="text-right pr-6">
            <p>Show Total In Words</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-around gap-4 mt-10">
            <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
              <i className="fa-solid fa-clipboard-list text-blue-500"></i> Add Terms
              and Conditions
            </button>

            <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
              <i className="fa-solid fa-pen-to-square text-blue-500"></i> Add
              Notes
            </button>

            <label className="flex items-center justify-center border rounded px-6 py-3 cursor-pointer">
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
              Create Invoice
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
};
