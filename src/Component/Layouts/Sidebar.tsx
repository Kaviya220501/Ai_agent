//demo
import { useState } from "react";
import logo from "../../assets/image.png";
import { useNavigate } from "react-router-dom";
import '../../App.css' 
interface ChildItem {
  title: string;
  path?: string; 
}

interface MenuItem {
  title: string;
  icon: string;
  key?: string;
  path?: string; 
  children?: ChildItem[];
}

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigate = useNavigate();

const handleNavigation = (path?: string) => {
  if (path) navigate(path);
  setIsMobileOpen(false); 
};

  const menuItems: MenuItem[] = [
    { title: "Home", icon: "fa-house", path: "/" },
    {
      title: "Parties",
      icon: "fa-users",
      key: "Parties",
      children: [
        { title: "Party Details", path: "/parties_details" },
      ],
    },
    {
      title: "Sales",
      icon: "fa-comments-dollar",
      key: "Sales",
      children: [
        { title: "Sales Invoice", path: "/Sales_Invoice" },
      ],
    },
    {
      title: "Purchase & Expenses",
      icon: "fa-cart-shopping",
      key: "purchase",
      children: [
        { title: "Purchase Bill", path: "/Purchase_Bill" },
      ],
    },
    {
      title: "Client Details",
      icon: "fa-user",
      key: "client",
      children: [
        { title: "Client", path: "/client" },
        { title: "Sales Orders",path:"/salesorder" },
        { title: "Client Invoice", path:"/client_invoice" },
        { title: "Delivery Challan", path:"/challan" },
        { title: "Payment Received",path:"/payment_recived" },
        { title: "Credit Notes", path:"/client_note" },
      ],
    },
    
    {
      title: "Order",
      icon: "fa-cart-shopping",
      key: "order",
      children: [
        { title: "Supplier",path:"/Supplier" },
        { title: "Purchase Orders",path:"/purchase-order" },
        { title: "Bills",path:"/bills" },
        { title: "Payment Paid",path:"/payment-paid" },
        { title: "Credit Notes",path:"/supplier-notes" },
      ],
    },
    { title: "Transactions", icon: "fa-building-columns" },
    { title: "Reports", icon: "fa-chart-column",path:"/report" },
    { title: "Expenses", icon: "fa-wallet",path:"/expenses" },
    { title: "Documents", icon: "fa-file", path:"/document" },
    { title: "Drawings", icon: "fa-pen-ruler" },
    { title: "Machinery", icon: "fa-industry", path:"/machinery" },
    { title: "AI Chat", icon: "fa-brands fa-discord", path:"/Ai-Chat" },
  ];

  const toggleMenu = (key?: string) => {
    if (!key) return;
    setOpenMenu(openMenu === key ? null : key);
  };

  return (
    <>
      <div
        className={` fixed top-1/2 -translate-y-1/2 z-50 transition-left duration-300 ease-in-out ${isMobileOpen ? "left-62" : "left-0"}`}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <div className="bg-[#21163C] text-white p-2 rounded-r-full shadow-lg cursor-pointer">
          <i
            className={`fa-solid ${
              isMobileOpen
                ? "fa-circle-chevron-left left-12"
                : "fa-circle-chevron-right"
            } text-2xl`}
          ></i>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 h-screen w-64 transform transition-transform duration-300 z-40
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="w-64 h-full text-gray-300 flex flex-col">
          <div className="flex items-center bg-[#181C2E] gap-3 px-5 py-4 cursor-pointer">
            <p><i className="fa-solid fa-robot"></i>  AI Agent</p>
          </div>

          <div className="flex-1 overflow-y-auto  bg-[#21163C] px-3 py-4 text-sm space-y-1 hide-scrollbar">
            {menuItems.map((item, index) => (
              <div key={index}>
                {!item.children ? (
                  <div onClick={() => handleNavigation(item.path)} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[#408DFB] cursor-pointer transition">
                    <i className={`fa-solid ${item.icon}`}></i>
                    <p className="text-[15px]">{item.title}</p>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => toggleMenu(item.key)}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-[#408DFB] transition"
                    >
                      <div className="flex items-center gap-3">
                        <i className={`fa-solid ${item.icon}`}></i>
                        <p className="text-[15px]">{item.title}</p>
                      </div>

                      <i
                        className={`fa-solid ${
                          openMenu === item.key
                            ? "fa-caret-down"
                            : "fa-caret-right"
                        } text-xl`}
                      ></i>
                    </button>

                    <div
  className={`ml-8 mt-1 space-y-1 overflow-hidden transition-all duration-300 ease-in-out
  ${openMenu === item.key ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
  `}
>
                        {item.children.map((child, i) => (
                          <div
                            key={i}
                            onClick={() => handleNavigation(child.path)}
                            className="px-3 py-2 rounded hover:bg-[#408DFB] cursor-pointer transition text-gray-400 hover:text-gray-50"
                          >
                            {child.title}
                          </div>
                        ))}
                      </div>
                    
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
