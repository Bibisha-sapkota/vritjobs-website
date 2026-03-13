import React, { useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../component/Footer";
import certificateImg from "../assets/certificate.png";

export default function Verification() {
  const navigate = useNavigate();
  const location = useLocation();
  const certificateRef = useRef(null);

  const data = useMemo(() => {
    return (
      location.state?.data || {
        completedBy: "Rajesh Kumar Sharma",
        issueDate: "Dec 30, 2024",
        totalHours: "52",
        infoTitle: "Data Analytics & Business Intelligence Complete Bootcamp",
        infoSubtitle: "With: Networking Basics",
        certificateNumber: "VRIT2026001234",
      }
    );
  }, [location.state]);

  const qrValue = useMemo(
    () => `VRIT Certificate: ${data.certificateNumber}`,
    [data.certificateNumber]
  );

  const qrSrc = useMemo(() => {
    const encoded = encodeURIComponent(qrValue);
    return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encoded}`;
  }, [qrValue]);

  // ✅ Download certificate image
  const handleDownload = async () => {
    try {
      // fetch local/remote image and download
      const res = await fetch(certificateImg);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.certificateNumber || "certificate"}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
      alert("Download failed. Please try again.");
    }
  };

  // ✅ Print only the certificate area
  const handlePrint = () => {
    const printContents = certificateRef.current?.innerHTML;
    if (!printContents) return;

    const w = window.open("", "", "width=900,height=700");
    if (!w) return;

    w.document.open();
    w.document.write(`
      <html>
        <head>
          <title>Print Certificate</title>
          <style>
            body { margin: 0; padding: 24px; font-family: Arial, sans-serif; }
            .wrap { display:flex; justify-content:center; }
            img { max-width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div class="wrap">
            ${printContents}
          </div>
          <script>
            window.onload = function () {
              window.focus();
              window.print();
              window.close();
            };
          </script>
        </body>
      </html>
    `);
    w.document.close();
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <div className="max-w-6xl mx-auto w-full px-4 lg:px-0 pt-6 flex items-center justify-between gap-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900"
          type="button"
        >
          <span className="text-lg">←</span> Back
        </button>

        {/* ✅ Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            type="button"
            className="px-4 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-bold"
          >
            Download
          </button>
          <button
            onClick={handlePrint}
            type="button"
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-800 text-sm font-bold"
          >
            Print
          </button>
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 lg:px-0 pt-8 pb-14">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-b from-[#00A3FF] to-[#004aad] shadow-xl flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            <h1 className="mt-6 text-3xl md:text-5xl font-extrabold">
              Certificate Verification
            </h1>
          </div>

          <div className="mt-10 bg-[#eaf3ff] border border-blue-200 rounded-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <div className="text-xs font-semibold text-gray-600">
                  Completed by
                </div>
                <div className="mt-1 font-extrabold">{data.completedBy}</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">
                  Issue Date
                </div>
                <div className="mt-1 font-extrabold">{data.issueDate}</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">
                  Total Hours
                </div>
                <div className="mt-1 font-extrabold">{data.totalHours}</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-600">
                  Information
                </div>
                <div className="mt-1 font-extrabold">{data.infoTitle}</div>
                <div className="mt-1 text-xs text-gray-600">
                  {data.infoSubtitle}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              {/* ✅ Print/Download target */}
              <div
                ref={certificateRef}
                className="bg-white rounded-2xl border border-gray-200 shadow-[0_20px_60px_rgba(15,23,42,0.18)] overflow-hidden"
              >
                <img
                  src={certificateImg}
                  alt="Verified Certificate"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="mt-3 text-xs text-gray-500">
                Certificate No:{" "}
                <span className="font-semibold text-gray-700">
                  {data.certificateNumber}
                </span>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(15,23,42,0.10)] p-6 flex flex-col items-center">
                <img
                  src={qrSrc}
                  alt="QR Code"
                  className="w-56 h-56 object-contain"
                />
                <div className="mt-4 text-xs text-gray-500 text-center">
                  Scan to verify certificate
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}