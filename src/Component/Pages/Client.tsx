"use client";

import { useEffect, useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import { useNavigate } from "react-router-dom";

interface Client {
  id: number;
  ClientName: string;
  EmailAddress: string;
  Address: string;
  Phone: number;
  PanNo: string;
  GstNo: string;
  VendorCode: string;
  ContactNo: string;
}

export default function Client() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/client")
      .then((res) => res.json())
      .then((data) => {
        const clientData = Array.isArray(data)
          ? data
          : Array.isArray(data?.client)
            ? data.client
            : [];

        setClients(clientData);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load client data");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-6">Loading clients...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">

      
        <Sidebar />
      

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <div className="flex-1 p-6 bg-gray-100 overflow-auto">
          <div className="bg-white border border-gray-300 rounded-lg shadow">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-300">
              <h2 className="text-lg font-semibold">Client</h2>
              <div className="flex gap-5">
                <div>
                  <button onClick={() => navigate("/NewCustomer")} className="bg-blue-500 px-4 py-1 rounded text-white">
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

            <div className="overflow-x-auto w-full">
              <table className="min-w-[125%] sm:min-w-full text-sm border border-gray-300 border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-3">
                      <input type="checkbox" />
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Client Name
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Email Address
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Address
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Phone
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      PAN No.
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      GST No.
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Vendor Code
                    </th>
                    <th className="border border-gray-300 px-4 py-3 text-left">
                      Multi - Contact No/Person
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {clients.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="border border-gray-300 px-4 py-6 text-center text-gray-500"
                      >
                        No clients found
                      </td>
                    </tr>
                  ) : (
                    clients.map((client) => (
                      <tr key={client.id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          <input type="checkbox" />
                        </td>

                        <td className="border border-gray-300 px-4 py-3 text-blue-600 font-medium whitespace-nowrap">
                          {client.ClientName}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.EmailAddress}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.Address}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.Phone.toString().replace(
                            /(\d{5})(\d+)/,
                            "$1 $2",
                          )}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.PanNo}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.GstNo}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.VendorCode}
                        </td>

                        <td className="border border-gray-300 px-4 py-3 whitespace-nowrap">
                          {client.ContactNo.toString().replace(
                            /(\d{5})(\d+)/,
                            "$1 $2",
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
