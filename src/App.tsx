import { Routes, Route } from "react-router-dom";
import Home from "../src/Component/Pages/Home";
import NewCustomer from "./Component/Pages/NewCustomer";
import Client from "./Component/Pages/Client";
import SalesOrder from "./Component/Pages/SalesOrder";
import { Challenge } from "./Component/Pages/Challenge";
import PaymentRecived from "./Component/Pages/PaymentRecived";
import { ClientInvoice } from "./Component/Pages/ClientInvoice";
import ClientNote from "./Component/Pages/ClientNote";
import { PurchaseOrder } from "./Component/Pages/PurchaseOrder";
import Bills from "./Component/Pages/Bills";
import { PaymentPaid } from "./Component/Pages/PaymentPaid";
import SupplierNotes from "./Component/Pages/SupplierNotes";
import Expenses from "./Component/Pages/Expenses";
import Report from "./Component/Pages/Report";
import Supplier from "./Component/Pages/Supplier";
import Document from "./Component/Pages/Documents";
import Machinery from "./Component/Pages/Machinery";
import Profile from "./Component/Pages/Profile";
import AiChat from "./Component/Pages/AiChat";
import Party_Details from "./Component/Pages/Party_Details";
import Sales_Invoice from "./Component/Pages/Sales_Invoice";
import Purchase_Bills from "./Component/Pages/Purchase_Bills";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/NewCustomer" element={<NewCustomer />} />
      <Route path="/client" element={<Client />} />
      <Route path="/salesorder" element={<SalesOrder />} />
      <Route path="/challan" element={<Challenge />} />
      <Route path="/payment_recived" element={<PaymentRecived />} />
      <Route path="/client_invoice" element={<ClientInvoice />} />
      <Route path="/client_note" element={<ClientNote />} />
      <Route path="/purchase-order" element={<PurchaseOrder />} />
      <Route path="/bills" element={<Bills />} />
      <Route path="/payment-paid" element={<PaymentPaid />} />
      <Route path="/supplier-notes" element={<SupplierNotes />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/report" element={<Report />} />
      <Route path="/Supplier" element={<Supplier />} />
      <Route path="/document" element={<Document />} />
      <Route path="/machinery" element={<Machinery />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/Ai-Chat" element={<AiChat />} />
       <Route path="/parties_details" element={<Party_Details />} />
       <Route path="/Sales_Invoice" element={<Sales_Invoice />} />
       <Route path="/Purchase_Bill" element={<Purchase_Bills />} />
    </Routes>
  );
}
