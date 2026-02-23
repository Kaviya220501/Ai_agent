import { useState } from "react";
import Sidebar from "../Layouts/Sidebar";
import TopBar from "../Layouts/TopBar";

export default function Document() {
  type DocumentType = {
    name: string;
    uploadedBy: string;
    date: string;
    url: string;
    type: string;
    selected: boolean;
  };

  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = () => {
    const newValue = !selectAll;
    setSelectAll(newValue);

    setDocuments((prev) => prev.map((doc) => ({ ...doc, selected: newValue })));
  };

  const handleSelect = (index: number) => {
    const updated = [...documents];
    updated[index].selected = !updated[index].selected;
    setDocuments(updated);
  };

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) {
      return (
        <i
          className="fa-solid fa-file-pdf "
          style={{ color: "rgb(185,16,16)" }}
        ></i>
      );
    } else if (type.includes("word")) {
      return (
        <i
          className="fa-solid fa-file"
          style={{ color: "rgb(44,102,209)" }}
        ></i>
      );
    } else if (type.includes("image")) {
      return (
        <i
          className="fa-solid fa-photo-film"
          style={{ color: "rgb(44,102,209)" }}
        ></i>
      );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <div className="flex-1 p-6 bg-gray-100 overflow-auto">
          <div className="bg-white border border-gray-300 ">
            <div className="flex justify-between items-center px-3 sm:px-6 py-2 sm:py-3 border-b border-gray-300">
              {" "}
              <h2 className="text-base sm:text-lg font-semibold">
                All Document
              </h2>
              <div className="flex gap-4">
                <input
                  type="file"
                  id="fileUpload"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const allowedTypes = [
                      "application/pdf",
                      "application/msword",
                      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                      "image/png",
                      "image/jpeg",
                      "image/jpg",
                    ];

                    if (!allowedTypes.includes(file.type)) {
                      alert("Only PDF, DOC and Image files allowed");
                      return;
                    }

                    const today = new Date().toLocaleDateString("en-GB");

                    setDocuments((prev) => [
                      ...prev,
                      {
                        name: file.name,
                        uploadedBy: "Admin",
                        date: today,
                        url: URL.createObjectURL(file),
                        type: file.type,
                        selected: false,
                      },
                    ]);
                  }}
                />
                <button
                  onClick={() => document.getElementById("fileUpload")?.click()}
                  className="bg-blue-500 cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded text-white hover:bg-blue-600"
                >
                  <i className="fa-solid fa-arrow-up-from-bracket  text-xl mr-1"></i>{" "}
                  Upload File
                </button>
 
                <button className="bg-gray-200 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base rounded hover:bg-gray-300">
                  <i className="fa-solid fa-ellipsis"></i>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left border border-gray-300  border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 border border-gray-300">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectAll}
                          onChange={handleSelectAll}
                          className="w-4 h-4"
                        />
                        <span>File Name</span>
                      </div>
                    </th>
                    <th className="p-3 border border-gray-300">Upload By</th>
                    <th className="p-3 border border-gray-300">Upload On</th>
                  </tr>
                </thead>

                <tbody>
                  {documents.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="text-center p-6 text-gray-500 border border-gray-300"
                      >
                        No documents available
                      </td>
                    </tr>
                  ) : (
                    documents.map((doc, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="p-3 border border-gray-300">
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={doc.selected}
                              onChange={() => handleSelect(index)}
                              className="w-4 h-4"
                            />

                            {getFileIcon(doc.type)}

                            <a
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline max-w-[200px] truncate block"
                            >
                              {doc.name}
                            </a>
                          </div>
                        </td>

                        <td className="p-3 border border-gray-300">
                          {doc.uploadedBy}
                        </td>

                        <td className="p-3 border border-gray-300">
                          {doc.date}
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
