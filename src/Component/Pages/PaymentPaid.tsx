import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
type Errors = {
  [key: string]: string;
};
[useState];
export const PaymentPaid = () => {
  const [saleOrdersOpen, setSaleOrdersOpen] = useState(true);
  const [page, setPage] = useState<"list" | "new">("list");
  const [form, setForm] = useState({
    clientName: "",
    PONum: "",
    terms: "",
    amountPaid: "",
    PaymentMode: "",
    InvoiceDate: "",
    PaymentDate: "",
    billBusiness: "",
    billPhone: "",
    billCountry: "India",
    billGSTIN: "",
    billAddress: "",
    billCity: "",
    billPostal: "",
    billState: "",
    gstin: "",
    shipCountry: "",
    shipBusiness: "",
    shipPhone: "",
    shipAddress: "",
    shipCity: "",
    shipPostal: "",
    shipState: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [fileName, setFileName] = useState("Attach a File");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors: Errors = {};

    if (!form.clientName.trim()) newErrors.clientName = "Client Name is required";
    if (!form.PaymentMode.trim()) newErrors.PaymentMode = "Client Name is required";
    if (!form.PONum.trim()) newErrors.PONum = "PO Invoice Number is required";
    if (!form.amountPaid)
      newErrors.amountPaid = "Amount Paid is required";
    if (!form.InvoiceDate) newErrors.InvoiceDate = "Invoice Date is required";
    if (!form.PaymentDate) newErrors.PaymentDate = "Payment Date is required";
    if (!form.terms) newErrors.terms = "Terms is required";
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

     const renderContent = () => {

  if (page === "list") {
    return (
      <div
        className="flex justify-between items-center px-6 py-4
                border border-gray-200 rounded-t-lg bg-white"
      >
        <h2 className="text-lg font-semibold ">
          All Payments{" "}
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
            Bill Payment
          </h2>
        )}

        <div className="space-y-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Client Name</label>
              <div className="flex flex-col w-full md:w-[420px]">
                <div className="flex w-full">
                  <select
                    name="clientName"
                    value={form.clientName}
                    onChange={handleChange}
                    className={`border px-3 py-2 rounded w-full md:w-[420px]
          ${errors.terms ? "border-red-500" : "border-gray-300"}`}
                  >
                    <option value="">Select Name</option>
                    <option value="Due on Receipt">Franklin Company Private Limited</option>
                    <option value="Net 15">Net 15</option>
                    <option value="Net 30">Net 30</option>
                  </select>

                </div>

                {errors.clientName && (
                  <p className="text-red-500 text-sm mt-1">{errors.clientName}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">PO Invoice Num</label>
              <div>
                <input
                  name="PONum"
                  value={form.PONum}
                  onChange={handleChange}
                  className={`border px-3 py-2 rounded w-full md:w-[330px]
        ${errors.PONum ? "border-red-500" : "border-gray-300"}`}
                />

                {errors.PONum && (
                  <p className="text-red-500 text-sm mt-1">{errors.PONum}</p>
                )}
              </div>
            </div>

 <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Invoice Date</label>
              <div>
                <input
                  type="date"
                  name="InvoiceDate"
                  value={form.InvoiceDate}
                  onChange={handleChange}
                  className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                />
                {errors.InvoiceDate && (
                  <p className="text-red-500 text-sm">{errors.InvoiceDate}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Amount Paid</label>
              <div>
                <input
                 type="number"
                  name="amountPaid"
                  value={form.amountPaid}
                  onChange={handleChange}
                  className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                />
                {errors.amountPaid && (
                  <p className="text-red-500 text-sm">{errors.amountPaid}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-[220px_1fr] gap-2 items-center max-[770px]:grid-cols-1">
                <label className="font-medium">Payment Date</label>

                <div>
                  <input
                    type="date"
                    name="PaymentDate"
                    value={form.PaymentDate}
                    onChange={handleChange}
                    className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                  />

                  {errors.PaymentDate && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.PaymentDate}
                    </p>
                  )}
                </div>
              </div>
            </div>

             <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
              <label className="font-medium">Payment Mode</label>
              <div className="flex flex-col w-full md:w-[330px]">
                <div className="flex w-full">
                  <select
                    name="PaymentMode"
                    value={form.PaymentMode}
                    onChange={handleChange}
                    className={`border px-3 py-2 rounded w-full md:w-[330px]
          ${errors.PaymentMode ? "border-red-500" : "border-gray-300"}`}
                  >
                    <option value="">Choose the payment term</option>
                    <option value="Due on Receipt">Franklin Company Private Limited</option>
                    <option value="Net 15">Net 15</option>
                    <option value="Net 30">Net 30</option>
                  </select>

                </div>

                {errors.PaymentMode && (
                  <p className="text-red-500 text-sm mt-1">{errors.PaymentMode}</p>
                )}
              </div>
            </div>
          </div>

          

       
        </div>

        <div className="mt-10 border rounded overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-6 bg-blue-600 text-white text-sm font-medium px-4 py-3">
              <div>Date</div>
              <div className="col-span-2">Bill</div>
              <div>Bill Amount</div>
              <div>Amount Due</div>
              <div>Payment</div>
            </div>

            <div className="grid grid-cols-6 gap-2 px-4 py-4 text-sm border-t items-center">
              <div>05/06/2025</div>
              <div className="col-span-2">9876543</div>
              <div>₹543</div>
              <div>₹543</div>
              <div>₹3,258</div>
            </div>

            <div className="p-4 bg-gray-50 flex justify-between items-start">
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

        <div className="flex flex-col lg:flex-row justify-end pt-10 gap-8">
          <div className="w-full lg:w-[420px] rounded-lg p-4 sm:p-6">

            <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
              <p>Amount Received</p>
              <p className="text-right">0.00</p>
            </div>

            <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
              <p>Amount used for Payments</p>
              <p className="text-right">0.00</p>
            </div>

            <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-6">
              <p>Amount Refunded</p>
              <p className="text-right">0.00</p>
              <span />
            </div>
             <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
              <p>Amount in Excess</p>
              <p className="text-right">0.00</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-around gap-4 mt-10">
          <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
            <i className="fa-solid fa-clipboard-list text-blue-500"></i> Terms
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
            Bill Payment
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
