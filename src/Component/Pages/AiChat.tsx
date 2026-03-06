import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";
import data from "../../../Data/client.json";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type Message = {
  type: "user" | "ai";
  text: string;
  chart?: any;
};

export default function AiChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  const askAI = () => {
    if (!question.trim()) return;

    const q = question.toLowerCase();

    let response = "I couldn't find anything related.";
    let chart: any = null;

    const customer = data.customer.find((c) => {
      const name = c.clientName.toLowerCase();
      return q.includes(name) || name.includes(q);
    });

    if (customer) {
      const outstanding = customer.salesValue - customer.paymentsReceived;

      response = `Customer Details

Name : ${customer.clientName}
Orders : ${customer.totalOrders}
Sales : ₹${customer.salesValue}
Received : ₹${customer.paymentsReceived}
Outstanding : ₹${outstanding}
Last Invoice : ${customer.lastInvoiceDate}`;

      chart = [
        { name: "Sales", value: customer.salesValue },
        { name: "Received", value: customer.paymentsReceived },
        { name: "Outstanding", value: outstanding },
        { name: "Orders", value: customer.totalOrders },
      ];
    }

    const client = data.client.find((c) => {
      const name = c.ClientName.toLowerCase();
      return q.includes(name) || name.includes(q);
    });

    if (client) {
      response = `Client Details

Name : ${client.ClientName}
Email : ${client.EmailAddress}
Phone : ${client.Phone}
Address : ${client.Address}
GST : ${client.GstNo}
Vendor Code : ${client.VendorCode}`;
    }

    const supplier = data.supplier.find((s) => {
      const name = s.supplierName.toLowerCase();
      return q.includes(name) || name.includes(q);
    });

    if (supplier) {
      response = `Supplier Details

Name : ${supplier.supplierName}
PO Count : ${supplier.poCount}
Supplied Amount : ₹${supplier.suppliedAmount}
Paid Amount : ₹${supplier.paidAmount}
Outstanding : ₹${supplier.outstanding}`;

      chart = [
        { name: "Supplied", value: supplier.suppliedAmount },
        { name: "Paid", value: supplier.paidAmount },
        { name: "Outstanding", value: supplier.outstanding },
      ];
    }

    const project = data.erection.find((p) => {
      const name = p.projectName.toLowerCase();
      return q.includes(name) || name.includes(q);
    });

    if (project) {
      response = `Project Details

Project : ${project.projectName}
Client : ${project.clientName}
Status : ${project.status}
Billed : ₹${project.billed}
Paid : ₹${project.paid}
Balance : ₹${project.balance}`;

      chart = [
        { name: "Billed", value: project.billed },
        { name: "Paid", value: project.paid },
        { name: "Balance", value: project.balance },
      ];
    }

    if (q.includes("top customer") || q.includes("highest sales")) {
      const sorted = [...data.customer].sort(
        (a, b) => b.salesValue - a.salesValue,
      );

      const top = sorted[0];

      response = `Top Customer

Name : ${top.clientName}
Total Orders : ${top.totalOrders}
Sales : ₹${top.salesValue}
Payments : ₹${top.paymentsReceived}`;

      chart = sorted.map((c) => ({
        name: c.clientName,
        value: c.salesValue,
      }));
    }

    if (q.includes("all customer") || q.includes("customer chart")) {

  response = "Customer Sales Overview";

  chart = data.customer.map((c) => ({
    name: c.clientName,
    value: c.salesValue
  }));
}

    setMessages((prev) => [
      ...prev,
      { type: "user", text: question },
      { type: "ai", text: response, chart: chart },
    ]);

    setQuestion("");
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <TopBar />

        <div className="flex flex-col flex-1 p-4 overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4  p-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-xl p-3 rounded-lg ${
                  msg.type === "user"
                    ? "ml-auto bg-blue-500 text-white"
                    : "bg-white shadow"
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>

                {msg.chart && (
                  <div className="h-64 mt-4 mx-2 ">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={msg.chart}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                          dataKey="value"
                          barSize={50}
                          radius={[10, 10, 0, 0]}
                        >
                          {msg.chart.map((entry: any, index: number) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={colors[index % colors.length]}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              className="flex-1 border p-2 rounded"
              placeholder="Ask about client, supplier, sales..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && askAI()}
            />

            <button
              onClick={askAI}
              className="bg-blue-500 text-white px-4 rounded"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
