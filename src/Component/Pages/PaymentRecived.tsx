import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

export default function PaymentRecived() {
  const [isNew, setIsNew] = useState(false);

  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.clientName) newErrors.clientName = "Client Name is required";

    if (!formData.amountReceived)
      newErrors.amountReceived = "Amount is required";
    else if (Number(formData.amountReceived) <= 0)
      newErrors.amountReceived = "Amount must be greater than 0";

    if (!formData.paymentDate)
      newErrors.paymentDate = "Payment Date is required";

    if (!formData.paymentMode)
      newErrors.paymentMode = "Payment Mode is required";

    if (!formData.taxDeducted)
      newErrors.taxDeducted = "Tax selection is required";

    if (totalApplied === 0)
      newErrors.payment = "Enter at least one invoice payment";

    if (totalApplied > Number(formData.amountReceived || 0))
      newErrors.amountReceived = "Applied amount cannot exceed received amount";

    if (!formData.invoiceNumber)
      newErrors.invoiceNumber = "Invoice Number is required";

    if (!formData.reference) newErrors.reference = "Reference is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const paymentFields = [
    { label: "Client Name", name: "clientName", type: "search" },
    { label: "Amount Received", name: "amountReceived", type: "currency" },
    { label: "Invoice Number", name: "invoiceNumber", type: "text" },
    { label: "Payment Date", name: "paymentDate", type: "date" },
    {
      label: "Payment Mode",
      name: "paymentMode",
      type: "select",
      options: ["Cash", "Bank Transfer", "UPI"],
    },
    {
      label: "Reference",
      name: "reference",
      type: "text",
    },
    {
      label: "Tax Deducted",
      name: "taxDeducted",
      type: "select",
      options: ["No Tax Deducted", "TDS 1%", "TDS 5%"],
    },
  ];

  const totalAmount = 542000;

  const [formData, setFormData] = useState({
    clientName: "",
    amountReceived: "",
    invoiceNumber: "",
    paymentDate: "",
    paymentMode: "",
    reference: "",
    taxDeducted: "",
    receivedFull: false,
  });

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;

    setFormData((prev) => ({
      ...prev,
      receivedFull: checked,
      amountReceived: checked ? totalAmount.toString() : "",
    }));
  };

  const [invoices, setInvoices] = useState([
    {
      id: 1,
      date: "01 Jan 2026",
      dueDate: "10 Jan 2026",
      invoiceNo: "INV-001",
      amount: 200000,
      amountDue: 200000,
      payment: "",
    },
    {
      id: 2,
      date: "05 Jan 2026",
      dueDate: "15 Jan 2026",
      invoiceNo: "INV-002",
      amount: 342000,
      amountDue: 342000,
      payment: "",
    },
  ]);

  const handlePaymentChange = (id: number, value: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, payment: value } : inv)),
    );

    if (Number(value) > 0) {
      setErrors((prev: any) => {
        const updated = { ...prev };
        delete updated.payment;
        return updated;
      });
    }
  };

  const handlePayFull = (id: number) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id ? { ...inv, payment: inv.amountDue.toString() } : inv,
      ),
    );
  };

  const clearAppliedAmount = () => {
    setInvoices((prev) => prev.map((inv) => ({ ...inv, payment: "" })));
  };

  const totalApplied = invoices.reduce(
    (sum, inv) => sum + Number(inv.payment || 0),
    0,
  );

  const renderContent = () => {
    if (isNew) {
      return (
        <div className="bg-white border border-gray-300 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-300">
            <h2 className="text-lg font-semibold">Record Payment</h2>
          </div>

          <div className="p-8 space-y-3">
            {paymentFields.map((field, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-4 lg:gap-6"
              >
                <label className="text-sm font-medium">{field.label}</label>

                {field.type === "search" && (
                  <div className="sm:col-span-1 lg:col-span-1 w-full">
                    <div className="flex">
                      <select
                        value={formData.clientName}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            clientName: e.target.value,
                          });
                          setErrors((prev: any) => ({
                            ...prev,
                            clientName: "",
                          }));
                        }}
                        className={`w-full border-gray-400 focus:border-gray-600 focus:ring-0 focus:outline-none border rounded-l px-3 py-2 ${
                          errors.clientName ? "border-red-500" : ""
                        }`}
                      >
                        <option value="">Select Client</option>
                        <option value="Gayathri & CO.">Gayathri & CO.</option>
                      </select>

                      <button className="bg-blue-600 px-4 rounded-r text-white">
                        <i className="fa-solid fa-magnifying-glass"></i>
                      </button>
                    </div>

                    {errors.clientName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.clientName}
                      </p>
                    )}
                  </div>
                )}

                {field.type === "currency" && (
                  <div className="col-span-1">
                    <div className="flex items-center">
                      <span className="px-3 py-2 border border-r-0 bg-gray-100 rounded-l">
                        INR
                      </span>

                      <input
                        type="number"
                        value={
                          formData[
                            field.name as keyof typeof formData
                          ] as string
                        }
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            [field.name]: e.target.value,
                            receivedFull: false,
                          });

                          setErrors((prev: any) => ({
                            ...prev,
                            [field.name]: "",
                          }));
                        }}
                        placeholder={field.label}
                        className={`w-full border border-gray-400 focus:border-gray-600 focus:ring-0 focus:outline-none rounded-r px-3 py-2 ${
                          errors[field.name] ? "border-red-500" : ""
                        }`}
                      />
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <input
                        type="checkbox"
                        checked={formData.receivedFull}
                        onChange={handleCheckbox}
                      />
                      <span className="text-sm">
                        Received Full Amount (₹
                        {totalAmount.toLocaleString("en-IN")})
                      </span>
                    </div>

                    {errors[field.name] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                )}

                {field.type === "select" && (
                  <div className="col-span-1">
                    <select
                      value={
                        formData[field.name as keyof typeof formData] as string
                      }
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev: any) => ({
                          ...prev,
                          [field.name]: "",
                        }));
                      }}
                      className={`w-full border  border-gray-400 focus:border-gray-600 focus:ring-0 focus:outline-none rounded px-3 py-2 ${
                        errors[field.name] ? "border-red-500" : ""
                      }`}
                    >
                      <option value="">Select</option>
                      {field.options?.map((option, i) => (
                        <option key={i} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {errors[field.name] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                )}

                {(field.type === "text" || field.type === "date") && (
                  <div className="col-span-1">
                    <input
                      type={field.type}
                      value={
                        formData[field.name as keyof typeof formData] as string
                      }
                      placeholder={field.name}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          [field.name]: e.target.value,
                        });

                        setErrors((prev: any) => {
                          const updated = { ...prev };
                          delete updated[field.name];
                          return updated;
                        });
                      }}
                      className={`w-full border border-gray-400 focus:border-gray-600 focus:ring-0 focus:outline-none rounded px-3 py-2 ${
                        errors[field.name] ? "border-red-500" : ""
                      }`}
                    />

                    {errors[field.name] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}

            <div className=" rounded-lg mt-8">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-blue-600 text-white px-4 sm:px-6 py-3 rounded-t-lg gap-3 sm:gap-0">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-sm sm:text-base">
                    Unpaid Invoices
                  </span>
                  <i className="fa-solid fa-sliders"></i>
                </div>

                <button
                  onClick={clearAppliedAmount}
                  className="text-sm cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  Clear Applied Amount
                </button>
              </div>

              <div className="bg-[#F5F5F5] px-4 sm:px-6 overflow-x-auto">
                <div className="min-w-max">
                  <div className="grid grid-cols-5 py-3 text-sm font-medium">
                    <div>Date</div>
                    <div>Invoice Number</div>
                    <div>Amount</div>
                    <div>Amount Due</div>
                    <div>Payment</div>
                  </div>

                  {invoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="grid grid-cols-5 py-4 items-center text-sm border-t border-gray-400"
                    >
                      <div>
                        {inv.date}
                        <div className="text-gray-500 text-xs">
                          Due Date: {inv.dueDate}
                        </div>
                      </div>

                      <div>{inv.invoiceNo}</div>

                      <div>{inv.amount.toLocaleString("en-IN")}</div>

                      <div>{inv.amountDue.toLocaleString("en-IN")}</div>

                      <div>
                        <input
                          type="number"
                          value={inv.payment}
                          onChange={(e) =>
                            handlePaymentChange(inv.id, e.target.value)
                          }
                          className="border border-gray-400 focus:border-gray-600 focus:ring-0 focus:outline-none rounded px-2 py-1 w-24 text-center"
                        />

                        <div
                          onClick={() => handlePayFull(inv.id)}
                          className="text-blue-600 text-xs mt-1 cursor-pointer"
                        >
                          Pay in full
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end px-6 py-4 text-sm">
                <span className="mr-2">Total :</span>
                <span className="font-medium">
                  {totalApplied.toLocaleString("en-IN")}
                </span>
              </div>
              {errors.payment && (
                <p className="text-red-500 text-sm px-6 pb-4">
                  {errors.payment}
                </p>
              )}

              <div className="flex justify-center sm:justify-end px-4 sm:px-6">
                <div className="bg-[#F5F5F5] rounded-lg p-4 sm:p-6 w-full max-w-md space-y-4 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Amount Received :</span>
                    <span className="font-medium">0.00</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      Amount used for Payments :
                    </span>
                    <span className="font-medium">0.00</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Amount Refunded :</span>
                    <span className="font-medium">0.00</span>
                  </div>

                  <div className="flex justify-between items-center font-semibold pt-2">
                    <span>Amount in Excess:</span>
                    <span>0.00</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 py-2 px-4 sm:px-10">
                <div className="flex items-center gap-3 text-sm">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>Email a “Thank you note for this payment”</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <button
                    className="
        w-full sm:w-[30%]
        flex items-center justify-center gap-2
        border rounded-md px-6 py-3
        bg-white hover:bg-gray-50
        text-sm
      "
                  >
                    <i className="fa-solid fa-percent text-blue-600"></i>
                    Add Terms & Conditions
                  </button>

                  <button
                    className="
        w-full sm:w-[30%]
        flex items-center justify-center gap-2
        border rounded-md px-6 py-3
        bg-white hover:bg-gray-50
        text-sm
      "
                  >
                    <i className="fa-solid fa-percent text-blue-600"></i>
                    Add Notes
                  </button>

                  <button
                    className="
        w-full sm:w-[30%]
        flex items-center justify-center gap-2
        border rounded-md px-6 py-3
        bg-white hover:bg-gray-50
        text-sm
      "
                  >
                    <i className="fa-solid fa-percent text-blue-600"></i>
                    Add Attachments
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-start gap-4 pt-6">
              <button
                onClick={() => {
                  if (validateForm()) {
                    alert("Payment Saved Successfully");
                  }
                }}
                className="bg-blue-600 px-6 py-2 rounded text-white hover:bg-blue-700 cursor-pointer"
              >
                Save
              </button>
              <button
                onClick={() => setIsNew(false)}
                className="border border-gray-300 px-6 py-2 rounded hover:bg-gray-300 transition cursor-pointer ease-in-out"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white border border-gray-300 rounded-lg shadow">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold">All Payments</h2>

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
