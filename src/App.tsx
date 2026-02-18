import { Routes, Route } from "react-router-dom";
import Home from "../src/Component/Pages/Home";
import NewCustomer from "./Component/Pages/NewCustomer";
import Client from "./Component/Pages/Client";
import SalesOrder from "./Component/Pages/SalesOrder";
import { Challenge } from "./Component/Pages/Challenge";
import PaymentRecived from "./Component/Pages/PaymentRecived";
import { ClientInvoice } from "./Component/Pages/ClientInvoice";
import ClientNote from "./Component/Pages/ClientNote";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/NewCustomer" element={<NewCustomer />} />
      <Route path="/client" element={<Client />} />
      <Route path="/salesorder" element={<SalesOrder />} />
      <Route path="/challenge" element={<Challenge />} />
      <Route path="/payment_recived" element={<PaymentRecived />} />
      <Route path="/client_invoice" element={<ClientInvoice />} />
      <Route path="/client_note" element={<ClientNote />} />
    </Routes>
  );
}
