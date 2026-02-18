import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
type Errors = {
  [key: string]: string;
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = () => {
    if (!validate()) return;
    console.log("Invoice Data:", form);
    alert("Invoice Created Successfully");
  };
 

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
              Client New Invoice
            </h2>
          )}

          <div className="space-y-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-2 items-center">
                <label className="font-medium">Client Name</label>
                <div className="flex flex-col w-full md:w-[330px]">
                  <div className="flex w-full">
                    <select
                      name="terms"
                      value={form.clientName}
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
                    onChange={handleChange}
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
                <label className="font-medium">Invoice Number</label>
                <div>
                  <input
                    type="number"
                    name="invoiceNumber"
                    value={form.invoiceNumber}
                    onChange={handleChange}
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
                    onChange={handleChange}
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
                      onChange={handleChange}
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
                      onChange={handleChange}
                      className="border border-gray-300 px-3 py-2 rounded w-full md:w-[330px]"
                    />

                    {errors.dueDate && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.dueDate}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button className="flex items-center gap-2 font-medium">
                <i className="fa-regular fa-square-plus text-red-800"></i>
                Add New Item
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-100">
                <h3 className="text-lg font-semibold mb-4">
                  Billed To{" "}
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
                      onBlur={validate}
                      className={`w-full border-b py-2 outline-none
      ${errors.billCountry ? "border-red-500" : "border-gray-300"}`}
                    >
                      <option value="">Select Country</option>
                      <option value="India">India</option>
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
                    <span>🇮🇳 +91</span>
                    <input
                      name="billPhone"
                      value={form.billPhone}
                      onChange={handleChange}
                      className="flex-1 outline-none"
                      placeholder="Phone Number"
                    />
                    {errors.billPhone && (
                      <p className="text-red-500 text-sm">{errors.billPhone}</p>
                    )}
                  </div>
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
                    <input
                      name="billCity"
                      value={form.billCity}
                      onChange={handleChange}
                      className="border-b border-gray-300 py-2 outline-none"
                      placeholder="City"
                    />
                    <input
                      name="billPostal"
                      value={form.billPostal}
                      onChange={handleChange}
                      className="border-b border-gray-300 py-2 outline-none"
                      placeholder="Postal Code"
                    />
                  </div>
                  {errors.billCity && (
                    <p className="text-red-500 text-sm">{errors.billCity}</p>
                  )}
                  {errors.billPostal && (
                    <p className="text-red-500 text-sm">{errors.billPostal}</p>
                  )}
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
                <div className="flex items-center p-5 pl-0">
                  <i className="fa-regular fa-envelope text-2xl pr-2 text-blue-700"></i>
                  <button
                    onClick={handleSubmit}
                    className=" text-black  py-3 rounded"
                  >
                    {" "}
                    Add Email
                  </button>
                  <i className="fa-regular fa-square-plus text-2xl pl-10 pr-2 text-blue-700" />
                  <button
                    onClick={handleSubmit}
                    className=" text-blackpy-3 rounded"
                  >
                    Add Pan
                  </button>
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
                      className={`w-full border-b py-2 outline-none
        ${errors.shipCountry ? "border-red-500" : "border-gray-300"}`}
                    >
                      <option value="">Select Country</option>
                      <option value="India">India</option>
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
                    <span>🇮🇳 +91</span>
                    <input
                      name="shipPhone"
                      value={form.shipPhone}
                      onChange={handleChange}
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
                    <input
                      name="shipCity"
                      value={form.shipCity}
                      onChange={handleChange}
                      className="border-b border-gray-300 py-2 outline-none"
                      placeholder="City"
                    />
                    <input
                      name="shipPostal"
                      value={form.shipPostal}
                      onChange={handleChange}
                      className="border-b border-gray-300 py-2 outline-none"
                      placeholder="Postal Code"
                    />
                  </div>

                  {errors.shipCity && (
                    <p className="text-red-500 text-sm">{errors.shipCity}</p>
                  )}
                  {errors.shipPostal && (
                    <p className="text-red-500 text-sm">{errors.shipPostal}</p>
                  )}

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

                  <div className="flex items-center">
                    <i className="fa-regular fa-envelope text-2xl pr-2 text-blue-700"></i>
                    <button type="button" className="text-black py-3">
                      Add Email
                    </button>

                    <i className="fa-regular fa-square-plus text-2xl pl-10 pr-2 text-blue-700"></i>
                    <button type="button" className="text-black py-3">
                      Add PAN
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <button className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-lg px-6 py-2">
                <span className="text-blue-600 text-xl">%</span>
                Edit GST
              </button>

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
              <i className="fa-solid fa-clipboard-list text-blue-500"></i> Terms
              and Conditions
            </button>

            <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
              <i className="fa-solid fa-pen-to-square text-blue-500"></i> Add
              Notes
            </button>
            <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
              <i className="fa-solid fa-table-list text-blue-500"></i> Select
              Template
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
