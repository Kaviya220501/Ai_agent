"use client";

import { useState, useEffect } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
interface SaleOrder {
  id: number;
  ClientName: string;
  WorkType: string;
  OrderNo: string;
  PONo: string;
  Description: string;
  BaseValue: number;
  CGST: number;
  SGST: number;
  IGST: number;
  TotalAmount: number;
  PaymentStatus: string;
  Date: string;
}


const Bills= () => {
  const [page, setPage] = useState<"list" | "new">("list");
  const [saleOrders, setSaleOrders] = useState<SaleOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/SaleOrder")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data: SaleOrder[]) => {
        setSaleOrders(data);
        setLoading(false);
      })
      .catch(() => {
        setSaleOrders([]);
        setLoading(false);
      });
  }, []);

  type FormState = {
  clientName: string;
  billNo: string;
  PONumber: string;
  billDate: string;
  dueDate: string;
  paymentType: string;
  addDescription: string,

};

type Errors = Partial<Record<keyof FormState | "tax", string>>;
const [form, setForm] = useState<FormState>({
  clientName: "",
  billNo: "",
  PONumber: "",
  billDate: "",
  dueDate: "",
  paymentType: "",
  addDescription: "",

});

const [errors, setErrors] = useState<Errors>({});
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  const { name, value, type } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]:
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : value,
  }));

  setErrors((prev) => ({ ...prev, [name]: "" }));
};
const validate = () => {
  const newErrors: Errors = {};

  if (!form.clientName.trim())
    newErrors.clientName = "Client name is required";

  if (!form.billNo.trim())
    newErrors.billNo = "Sales order number is required";

  if (!form.PONumber.trim())
    newErrors.PONumber = "Client PO number is required";

  if (!form.billDate)
    newErrors.billDate = "Client PO date is required";
  
  if (!form.dueDate)
    newErrors.dueDate = "Sales order date is required";

  if (!form.paymentType)
    newErrors.paymentType = "Payment terms is required";
  if (!form.addDescription.trim()) {
    newErrors.addDescription = "Description is required";
  }
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
const handleSave = () => {
  if (!validate()) return;
  console.log("VALID FORM DATA:", form);
};

  if (page === "list") {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-100">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />

          <div className="flex-1 p-6 bg-gray-100 overflow-auto">
            <div className="flex px-6 py-4 flex justify-between items-center px-6 py-4
                border border-gray-200 rounded-t-lg bg-white">
              <h2 className="text-lg font-semibold">Unpaid Bills</h2>

               <div className="flex gap-5">
              <div>
                <button
                  onClick={() => setPage("new")}
                  className="bg-gray-200 text-black px-4 py-2 rounded flex items-center gap-2"
                >
                  <i className="fa-regular fa-square-plus" />
                  Upload Bill
                </button>{" "}
              </div>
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
                <button className="bg-gray-200 text-gray px-4 py-2 rounded">
                  {" "}
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
              </div>
            </div>
          </div>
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

          <div className="bg-white mx-6 my-4 p-6 border border-gray-200 rounded shadow-sm">
            {page === "new" && (
              <h2 className="-mx-6 px-6 pb-3 mb-6 text-2xl font-semibold border-b border-gray-200">
                New Bill
              </h2>
            )}
            <div className="space-y-5 max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Client Name</label>

  <div>
    <div className="flex">
      <input
        name="clientName"
        value={form.clientName}
        onChange={handleChange}
        placeholder="Select a Customer"
        className="w-full md:w-[480px] border border-r-0 px-3 py-2 rounded-l-md"
      />

      <button className="bg-blue-600 text-white px-4 rounded-r">
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </div>

    {errors.clientName && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.clientName}
      </p>
    )}
  </div>
</div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Bill Number</label>

  <div>
    <input
      name="billNo"
      value={form.billNo}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="Bill Number"
    />

    {errors.billNo && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.billNo}
      </p>
    )}
  </div>
</div>


             <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">PO Number</label>

  <div>
    <input
      name="PONumber"
      value={form.PONumber}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="Order Number"
    />

    {errors.PONumber && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.PONumber}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Bill Date</label>

  <div>
    <input
      type="date"
      name="billDate"
      value={form.billDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.billDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.billDate}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Due Date</label>

  <div>
    <input
      type="date"
      name="dueDate"
      value={form.dueDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.dueDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.dueDate}
      </p>
    )}
  </div>
</div>

  <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Payment Type</label>

  <div>
    <select
      name="paymentType"
      value={form.paymentType}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    >
      <option value="">Select</option>
      <option value="Due on Receipt">Gpay</option>
      <option value="Due on Receipt">Cash</option>
    </select>

    {errors.paymentType && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.paymentType}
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
            <div className="mt-10 border rounded overflow-hidden">
              <div className="hidden md:grid grid-cols-10 bg-blue-600 text-white text-sm font-medium px-4 py-3">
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

              <div className="grid grid-cols-2 md:grid-cols-10 gap-2 px-4 py-4 text-sm border-t items-center">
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
                  className="border p-3 rounded w-1/2 text-sm"
                  placeholder="Enter Description"
                />
                <button className="flex items-center gap-2 text-gray-700 mt-2">
                  <i className="fa-regular fa-clone"></i> Duplicate
                </button>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row justify-end pt-10 gap-8">
              <div className="w-full lg:w-[420px] bg-gray-100 rounded-lg p-4 sm:p-6">
                <div className="flex justify-between mb-6">
                  <p className="font-semibold text-lg">Sub Total</p>
                  <p className="font-semibold text-lg">₹3,258</p>
                </div>

                <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                  <p>Add Discount</p>
                  <div className="flex border rounded overflow-hidden">
                    <input
                      type="text"
                      className="w-full px-3 py-2 outline-none"
                    />
                    <select className="px-3 py-2 bg-gray-200 outline-none">
                      <option>%</option>
                      <option>₹</option>
                    </select>
                  </div>
                  <p className="text-right text-gray-500">0.00</p>
                </div>

                <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-4">
                  <p>Select Tax</p>
                  <select className="border rounded px-3 py-2 outline-none">
                    <option>Select a Tax</option>
                    <option>GST 18%</option>
                    <option>GST 12%</option>
                  </select>
                  <p className="text-right text-gray-500">0.00</p>
                </div>

                <div className="grid grid-cols-[1fr_1.2fr_auto] gap-4 items-center mb-6">
                  <p>Adjustment</p>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2 outline-none"
                  />
                  <span />
                </div>

                <hr className="my-4" />

                <div className="flex justify-between">
                  <p className="font-semibold text-lg">Total</p>
                  <p className="font-semibold text-lg">₹3,258</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-around gap-4 mt-10">
              <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
                <i className="fa-solid fa-clipboard-list text-blue-500"></i> Terms and
                Conditions
              </button>

              <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
                <i className="fa-solid fa-pen-to-square text-blue-500"></i> Add Notes
              </button>

              <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
                <i className="fa-solid fa-paperclip text-blue-500"></i> Attach a File
              </button>
            </div>

            <div className="flex flex-col justify-center sm:flex-row gap-4 mt-8">
              <button
  onClick={handleSave}
  className="bg-blue-600 text-white px-8 py-3 rounded w-full sm:w-auto"
>
  Generate Bill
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
      </div>
    </div>
  );
};

export default Bills;
