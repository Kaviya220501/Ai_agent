"use client";

import { useEffect, useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

interface Client {
  id: number;
  clientName: string;
  totalOrders: number;
  salesValue: number;
  paymentsReceived: number;
  creditNotes: number;
  lastInvoiceDate: string;
}

interface Supplier {
  id: number;
  supplierName: string;
  poCount: number;
  suppliedAmount: number;
  paidAmount: number;
  outstanding: number;
  lastPODate: string;
  lastPaymentDate: string;
}

interface Erection {
  id: number;
  projectName: string;
  clientName: string;
  startDate: string;
  targetDate: string;
  status: string;
  billed: number;
  paid: number;
  balance: number;
}

export default function Invoice() {
  const [clients, setClients] = useState<Client[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [erections, setErections] = useState<Erection[]>([]);

  const [clientOpen, setClientOpen] = useState(true);
  const [supplierOpen, setSupplierOpen] = useState(true);
  const [erectionOpen, setErectionOpen] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:3000/customer").then((res) => res.json()),
      fetch("http://localhost:3000/supplier").then((res) => res.json()),
      fetch("http://localhost:3000/erection").then((res) => res.json()),
    ])
      .then(([clientData, supplierData, erectionData]) => {
        setClients(clientData);
        setSuppliers(supplierData);
        setErections(erectionData);
      })
      .catch((err) => console.error(err));
  }, []);

  const formatCurrency = (amount?: number) => {
  if (amount == null) return "₹0"; 
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
};


  return (
    <div className="flex h-screen bg-gray-100">
      
    <Sidebar />
  
      <div className="flex-1 flex flex-col overflow-hidden">

      <TopBar/>
      <div className="flex-1 p-6 bg-gray-100  space-y-6 overflow-auto">
        <div className="bg-white border border-gray-200 rounded-lg shadow border-l-4 border-l-blue-500">
          <div
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-6 py-2 gap-2 cursor-pointer"
            onClick={() => setClientOpen(!clientOpen)}
          >
            <div className="flex items-center gap-2">
              <i
                className={`fa-solid ${
                  clientOpen ? "fa-chevron-up" : "fa-chevron-down"
                } text-blue-600 cursor-pointer`}
                onClick={() => setClientOpen(!clientOpen)}
              />
              <h2 className="text-lg font-semibold text-blue-600">Client</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                Filter
              </button>
              <select className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                <option>2025 - 2026</option>
                <option>2024 - 2025</option>
              </select>
            </div>
          </div>

          {clientOpen && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-300 border-collapse">
                <thead className="border-gray-300 border-t border-b">
                  <tr>
                    <td className="p-4 font-bold border border-gray-300">
                      Client Name
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Total Orders
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Sales Value
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Payments Received
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Credit Notes
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Outstanding
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Last Invoice Date
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c) => {
                    const outstanding =
                      c.salesValue - c.paymentsReceived - c.creditNotes;

                    return (
                      <tr
                        key={c.id}
                        className="border-b border-gray-300 hover:bg-gray-50"
                      >
                        <td className="p-4 border border-gray-300">
                          {c.clientName}
                        </td>
                        <td className="p-4 border border-gray-300">
                          {c.totalOrders}
                        </td>
                        <td className="p-4 border border-gray-300">
                          {formatCurrency(c.salesValue)}
                        </td>
                        <td className="p-4 border border-gray-300">
                          {formatCurrency(c.paymentsReceived)}
                        </td>
                        <td className="p-4 border border-gray-300">
                          {c.creditNotes ? formatCurrency(c.creditNotes) : "-"}
                        </td>
                        <td className="p-4 font-medium border border-gray-300">
                          {formatCurrency(outstanding)}
                        </td>
                        <td className="p-4 border border-gray-300">
                          {c.lastInvoiceDate}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow border-l-4 border-l-green-500">
          <div
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-6 py-2 gap-2 cursor-pointer"
            onClick={() => setSupplierOpen(!supplierOpen)}
          >
            <div className="flex items-center gap-2">
              <i
                className={`fa-solid ${
                  clientOpen ? "fa-chevron-up" : "fa-chevron-down"
                } text-blue-600 cursor-pointer`}
                onClick={() => setClientOpen(!clientOpen)}
              />
              <h2 className="text-lg font-semibold text-green-600">Supplier</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                Filter
              </button>
              <select className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                <option>2025 - 2026</option>
                <option>2024 - 2025</option>
              </select>
            </div>
          </div>

          {supplierOpen && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-gray-300 border-t border-b">
                  <tr>
                    <td className="p-4 font-bold border border-gray-300">
                      Supplier Name
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      PO Count
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Supplied Amount
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Paid Amount
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Outstanding
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Last PO Date
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Last Payment Date
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map((s) => (
                    <tr
                      key={s.id}
                      className="border-b border-gray-300 hover:bg-gray-50"
                    >
                      <td className="p-4 border border-gray-300">
                        {s.supplierName}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {s.poCount}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(s.suppliedAmount)}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(s.paidAmount)}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(s.outstanding)}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {s.lastPODate}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {s.lastPaymentDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow border-l-4 border-l-pink-500">
          <div
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-6 py-2 gap-2 cursor-pointer"
            onClick={() => setErectionOpen(!erectionOpen)}
          >
            <div className="flex items-center gap-2">
              <i
                className={`fa-solid ${
                  clientOpen ? "fa-chevron-up" : "fa-chevron-down"
                } text-blue-600 cursor-pointer`}
                onClick={() => setClientOpen(!clientOpen)}
              />
              <h2 className="text-lg font-semibold text-pink-600">Erection</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                Filter
              </button>
              <select className="border border-gray-300 px-3 py-1 rounded-md text-sm">
                <option>2025 - 2026</option>
                <option>2024 - 2025</option>
              </select>
            </div>
          </div>

          {erectionOpen && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-gray-300 border-t border-b">
                  <tr>
                    <td className="p-4 font-bold border border-gray-300">
                      Project Name
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Client Name
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Start Date
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Target Date
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Status
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Billed
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Paid
                    </td>
                    <td className="p-4 font-bold border border-gray-300">
                      Balance
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {erections.map((e) => (
                    <tr
                      key={e.id}
                      className="border-b border-gray-300 hover:bg-gray-50"
                    >
                      <td className="p-4 border border-gray-300">
                        {e.projectName}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {e.clientName}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {e.startDate}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {e.targetDate}
                      </td>
                      <td className="p-4 border border-gray-300">
                        <span
                          className={`px-3 py-1 rounded text-white text-xs ${
                            e.status === "Completed"
                              ? "bg-green-500"
                              : "bg-yellow-500"
                          }`}
                        >
                          {e.status}
                        </span>
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(e.billed)}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(e.paid)}
                      </td>
                      <td className="p-4 border border-gray-300">
                        {formatCurrency(e.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
