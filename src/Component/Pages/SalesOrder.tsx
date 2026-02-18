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
const SalesOrder = () => {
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
                <div className="flex">
                  <input
                    className="w-full border border-r-0 px-3 py-2 rounded-l-md rounded-r-none"
                    placeholder="Shree"
                  />
                  <button className="bg-blue-600 text-white px-4 rounded-r">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Work Type</label>
                <select className="w-full border px-3 py-2 rounded">
                  <option>Select</option>
                  <option>Wiring & Panel</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Sales Order Num</label>
                <input
                  className="w-full border px-3 py-2 rounded"
                  placeholder="SO-601"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Client PO Number</label>
                <input
                  className="w-full border px-3 py-2 rounded"
                  placeholder="CPO-2211"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Client PO Date</label>
                <input
                  type="date"
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Reference</label>
                <input
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Reference Number"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Sales Order Date</label>
                <input
                  type="date"
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Expected Shipment Date</label>
                <input
                  type="date"
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">Payment Terms</label>
                <select className="w-full border px-3 py-2 rounded">
                  <option>Select</option>
                  <option>Due on Receipt</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-start md:items-center gap-2 md:gap-6">
                <label className="font-medium">GST</label>

                <div className="flex flex-wrap gap-3">
                  <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5" />
                    <span>SGST</span>
                  </label>

                  <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5" />
                    <span>CGST</span>
                  </label>

                  <label className="flex items-center gap-3 border rounded px-4 py-3 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5" />
                    <span>IGST</span>
                  </label>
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

            <div className="mt-6 border-2 border-dashed border-gray-300 rounded p-4 text-center">
              <button className="flex items-center gap-2 mx-auto text-black-600 font-medium">
                <i className="fa-regular fa-square-plus text-red-800"></i> Add
                New Item
              </button>
            </div>
            <div className="flex flex-col lg:flex-row justify-center pt-10 gap-8">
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
                <i className="fa-solid fa-clipboard-list"></i> Terms and
                Conditions
              </button>

              <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
                <i className="fa-solid fa-pen-to-square"></i> Add Notes
              </button>

              <button className="flex items-center justify-center gap-2 border rounded px-6 py-3 w-full sm:w-auto">
                <i className="fa-solid fa-paperclip"></i> Attach a File
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button className="bg-blue-600 text-white px-8 py-3 rounded w-full sm:w-auto">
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
