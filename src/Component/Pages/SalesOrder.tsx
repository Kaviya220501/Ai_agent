"use client";

import { useState, useEffect } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import '../../App.css' 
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


const SalesOrder = () => {
  const [page, setPage] = useState<"list" | "new">("list");
  const [saleOrders, setSaleOrders] = useState<SaleOrder[]>([]);
  const [loading, setLoading] = useState(true);
  
const [editingCell, setEditingCell] = useState<{
  row: number;
  field: keyof Item;
} | null>(null);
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
  workType: string;
  salesOrderNum: string;
  clientPONumber: string;
  clientPODate: string;
  reference: string;
  salesOrderDate: string;
  expectedShipmentDate: string;
  paymentTerms: string;
  sgst: boolean;
  cgst: boolean;
  igst: boolean;
};

type Errors = Partial<Record<keyof FormState | "tax", string>>;
const [form, setForm] = useState<FormState>({
  clientName: "",
  workType: "",
  salesOrderNum: "",
  clientPONumber: "",
  clientPODate: "",
  reference: "",
  salesOrderDate: "",
  expectedShipmentDate: "",
  paymentTerms: "",
  sgst: false,
  cgst: false,
  igst: false,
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

  if (!form.workType)
    newErrors.workType = "Work type is required";

  if (!form.salesOrderNum.trim())
    newErrors.salesOrderNum = "Sales order number is required";

  if (!form.clientPONumber.trim())
    newErrors.clientPONumber = "Client PO number is required";

  if (!form.clientPODate)
    newErrors.clientPODate = "Client PO date is required";

   if (!form.reference.trim()) {
    newErrors.reference = "Reference is required";
  }
  
  if (!form.salesOrderDate)
    newErrors.salesOrderDate = "Sales order date is required";

  if (!form.expectedShipmentDate)
    newErrors.expectedShipmentDate =
      "Expected shipment date is required";

  if (!form.paymentTerms)
    newErrors.paymentTerms = "Payment terms is required";

  if (!form.sgst && !form.cgst && !form.igst)
    newErrors.tax = "Select at least one GST option";


  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
const handleSave = () => {
  if (!validate()) return;
  console.log("VALID FORM DATA:", form);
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
 const generatePo = () => Math.floor(1000000 + Math.random() * 9000000).toString();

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

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [descriptionBox, setDescriptionBox] = useState("");
  

  const handleDescriptionChange = (value: string) => {
    if (selectedIndex === null) return;

    const updated = [...items];
    updated[selectedIndex].description = value;
    setItems(updated);
    setDescriptionBox(value);
  };

  const handleDuplicate = (index: number) => {
  const newItem = { ...items[index] };
  setItems([...items, newItem]);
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
 const updateItem = (
  index: number,
  field: keyof Item,
  value: string | number
) => {
  const updated = [...items];

  updated[index] = {
    ...updated[index],
    [field]: value,
  };

  const quantity = Number(updated[index].quantity) || 0;
  const rate = Number(updated[index].rate) || 0;
  const cgst = Number(updated[index].cgst) || 0;
  const sgst = Number(updated[index].sgst) || 0;

  const base = quantity * rate;
  const cgstAmount = (base * cgst) / 100;
  const sgstAmount = (base * sgst) / 100;

  updated[index].amount = base + cgstAmount + sgstAmount;

  setItems(updated);
};

const [discount, setDiscount] = useState("");
const [discountType, setDiscountType] = useState("%");
const [taxRate, setTaxRate] = useState(0);
const [adjustment, setAdjustment] = useState("");

const subTotal = items.reduce((total, item) => {
  return total + Number(item.amount || 0);
}, 0);

let discountValue = 0;

if (discountType === "%") {
  discountValue = (subTotal * Number(discount || 0)) / 100;
} else {
  discountValue = Number(discount || 0);
}

const taxableAmount = subTotal - discountValue;
const taxValue = (taxableAmount * taxRate) / 100;

const adjustmentValue = Number(adjustment || 0);

const finalTotal =
  taxableAmount + taxValue + adjustmentValue;
const handleRemove = (index: number) => {
  const updated = items.filter((_, i) => i !== index);
  setItems(updated);
};

const [showTermsPopup, setShowTermsPopup] = useState(false);
const [agreeTerms, setAgreeTerms] = useState(false);

const [showNotesPopup, setShowNotesPopup] = useState(false);
const [notes, setNotes] = useState("");
const [tempNotes, setTempNotes] = useState("");

  const [fileName, setFileName] = useState("Attach a File");

  if (page === "list") {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-100">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />

          <div className="flex-1 p-6 bg-gray-100 overflow-auto">
            <div className="flex justify-between items-center px-6 py-4">
              <h2 className="text-lg font-semibold">All Sales Orders</h2>

              <button
                onClick={() => setPage("new")}
                className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
              >
                <i className="fa-regular fa-square-plus" />
                New
              </button>
            </div>

            <div className="overflow-x-auto  mr-5 ml-5 ">
              <table className="min-w-[1100px] w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border px-4 py-3">
                      <input type="checkbox" />
                    </th>
                    <th className="border px-4 py-3 text-left">Order No</th>
                    <th className="border px-4 py-3 text-left">Client Name</th>
                    <th className="border px-4 py-3 text-left">Description</th>
                    <th className="border px-4 py-3 text-right">Base Value</th>
                    <th className="border px-4 py-3 text-right">CGST</th>
                    <th className="border px-4 py-3 text-right">SGST</th>
                    <th className="border px-4 py-3 text-right">IGST</th>
                    <th className="border px-4 py-3 text-right">
                      Total Amount
                    </th>
                    <th className="border px-4 py-3 text-center">Status</th>
                    <th className="border px-4 py-3 text-left">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={11} className="text-center py-6">
                        Loading sales orders...
                      </td>
                    </tr>
                  ) : saleOrders.length === 0 ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="border px-4 py-6 text-center text-gray-500"
                      >
                        No sales orders found
                      </td>
                    </tr>
                  ) : (
                    saleOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="border px-4 py-3">
                          <input type="checkbox" />
                        </td>

                        <td className="border px-4 py-3 font-medium text-blue-600">
                          {order.OrderNo}
                        </td>

                        <td className="border px-4 py-3">{order.ClientName}</td>
                        <td className="border px-4 py-3">
                          {order.Description}
                        </td>

                        <td className="border px-4 py-3 text-right">
                          ₹{order.BaseValue.toLocaleString()}
                        </td>

                        <td className="border px-4 py-3 text-right">
                          ₹{order.CGST.toLocaleString()}
                        </td>

                        <td className="border px-4 py-3 text-right">
                          ₹{order.SGST.toLocaleString()}
                        </td>

                        <td className="border px-4 py-3 text-right">
                          ₹{order.IGST.toLocaleString()}
                        </td>

                        <td className="border px-4 py-3 text-right font-semibold">
                          ₹{order.TotalAmount.toLocaleString()}
                        </td>

                        <td
                          className={`border px-4 py-3 text-center text-white ${
                            order.PaymentStatus === "Paid"
                              ? "bg-green-600"
                              : "bg-orange-600"
                          }`}
                        >
                          {order.PaymentStatus}
                        </td>

                        <td className="border px-4 py-3">{order.Date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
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
                New Sales Order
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
  <label className="font-medium">Sales Order Num</label>

  <div>
    <input
      name="salesOrderNum"
      value={form.salesOrderNum}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="SO-601"
    />

    {errors.salesOrderNum && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.salesOrderNum}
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
  <label className="font-medium">Client PO Date</label>

  <div>
    <input
      type="date"
      name="clientPODate"
      value={form.clientPODate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.clientPODate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.clientPODate}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Reference</label>

  <div>
    <input
      name="reference"
      value={form.reference}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
      placeholder="Reference Number"
    />
     {errors.reference && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.reference}
      </p>
    )}
  </div>
</div>


              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Sales Order Date</label>

  <div>
    <input
      type="date"
      name="salesOrderDate"
      value={form.salesOrderDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.salesOrderDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.salesOrderDate}
      </p>
    )}
  </div>
</div>

             <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
  <label className="font-medium">Expected Shipment Date</label>

  <div>
    <input
      type="date"
      name="expectedShipmentDate"
      value={form.expectedShipmentDate}
      onChange={handleChange}
      className="w-full md:w-[330px] border px-3 py-2 rounded"
    />

    {errors.expectedShipmentDate && (
      <p className="mt-1 text-red-500 text-sm">
        {errors.expectedShipmentDate}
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
          className=""
        />
        <span>CGST</span>
      </label>

      <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
        <input
          type="checkbox"
          name="igst"
          checked={form.igst}
          onChange={handleChange}
          className=""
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
</div>

            </div>
        <div className="mt-10 border rounded overflow-hidden">

  <div className="overflow-x-auto hide-scrollbar">

    <div className="grid grid-cols-11 min-w-[1100px] bg-blue-600 text-white text-sm font-medium px-7 py-3">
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
        className="grid grid-cols-11 min-w-[1100px] gap-2 px-7 py-3 text-sm border-t items-center"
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
              className={` py-1 border border-blue-500 rounded outline-none w-full ${
                isDescription ? "col-span-2" : ""
              }`}
              value={item[field]}
              onChange={(e) =>
                updateItem(
                  index,
                  field,
                  isNumberField
                    ? Number(e.target.value)
                    : e.target.value
                )
              }
              onBlur={() => setEditingCell(null)}
            />
          ) : (
            <div
              key={field}
              className={`py-1 cursor-pointer ${
                isDescription ? "col-span-2" : ""
              }`}
              onClick={() =>
                setEditingCell({ row: index, field })
              }
            >
              {field === "rate"
                ? `₹${item[field]}`
                : field === "cgst" || field === "sgst"
                ? `${item[field]}%`
                : item[field]}
            </div>
          );
        })}

        <div className="font-medium">₹{item.amount}</div>

        <div className="flex justify-center">
          <button
            onClick={() => handleRemove(index)}
            className="text-red-600 hover:text-red-400 text-lg"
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
      onChange={(e) =>
        handleDescriptionChange(e.target.value)
      }
      className="border p-3 rounded w-full md:w-1/2 text-sm"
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

      <div className="mt-6 border-2 border-dashed border-gray-300 rounded p-1 text-center">
        <button
          onClick={handleAddItem}
          className="flex items-center gap-2 mx-auto font-medium"
        >
          <i className="fa-regular fa-square-plus text-red-800"></i>
          Add New Item
        </button>
      </div>
           <div className="flex flex-col lg:flex-row justify-end pt-10 gap-8 px-4">

  <div className="w-full lg:w-[420px] bg-gray-100 rounded-lg p-4 sm:p-6">

    <div className="flex justify-between mb-6">
      <p className="font-semibold text-base sm:text-lg">Sub Total</p>
      <p className="font-semibold text-base sm:text-lg">
        ₹{subTotal.toLocaleString()}
      </p>
    </div>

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

    <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_auto] gap-3 sm:gap-4 items-center mb-4">
      <p className="text-sm sm:text-base">Select Tax</p>

      <select
        onChange={(e) => setTaxRate(Number(e.target.value))}
        className="border rounded px-3 py-2 outline-none w-full bg-white"
      >
        <option value={0}>Select a Tax</option>
        <option value={18}>GST 18%</option>
        <option value={12}>GST 12%</option>
      </select>

      <p className="text-right text-gray-500 text-sm sm:text-base">
        ₹{taxValue.toFixed(2)}
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.2fr_auto] gap-3 sm:gap-4 items-center mb-6">
      <p className="text-sm sm:text-base">Adjustment</p>

      <input
        type="number"
        value={adjustment}
        onChange={(e) => setAdjustment(e.target.value)}
        className="w-full border rounded px-3 py-2 outline-none bg-white"
      />

      <span className="hidden sm:block" />
    </div>

    <hr className="my-4" />

    <div className="flex justify-between">
      <p className="font-semibold text-base sm:text-lg">Total</p>
      <p className="font-semibold text-base sm:text-lg">
        ₹{finalTotal.toLocaleString(undefined, {
          minimumFractionDigits: 2,
        })}
      </p>
    </div>

  </div>
</div>

            <div className="flex flex-col sm:flex-row justify-around gap-4 mt-10">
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

            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
  onClick={handleSave}
  className="bg-blue-600 text-white px-8 py-3 rounded w-full sm:w-auto"
>
  Save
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

export default SalesOrder;
