import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

const Success = () => {
  const [searchParams] = useSearchParams();
  const queryData = searchParams.get("data");

  // State Management
  const [loading, setLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [refId, setRefId] = useState("N/A");
  const [paidAmount, setPaidAmount] = useState("0"); // Amount को लागि नयाँ State
  const [errorMsg, setErrorMsg] = useState("");

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useEffect(() => {
    const verifyTransaction = async () => {
      if (!queryData) {
        setLoading(false);
        setErrorMsg("No transaction data found in the URL.");
        return;
      }

      try {
        setLoading(true);
        // 1. URL बाट आएको eSewa को Base64 string लाई decode गर्ने
        const decodedString = atob(queryData);
        const parsedData = JSON.parse(decodedString);

        // 2. Backend मा verification को लागि POST request पठाउने
        const response = await axios.post(
          "http://localhost:7777/api/payment/verify",
          {
            product_code: parsedData.product_code,
            transaction_uuid: parsedData.transaction_uuid,
            total_amount: parsedData.total_amount,
          },
        );

        if (response.data.success) {
          setIsVerified(true);
          // eSewa र backend बाट प्रमाणीकरण भएर आएको वास्तविक Data set गर्ने
          setRefId(
            response.data.result?.transaction_code ||
              parsedData.transaction_uuid,
          );
          setPaidAmount(parsedData.total_amount); // eSewa ले फर्काएको amount यहाँ राखिन्छ
        } else {
          setErrorMsg("Payment verification rejected by system.");
        }
      } catch (error) {
        console.error("Verification Error:", error);
        setErrorMsg(
          error.response?.data?.message ||
            "Verification failed due to a server error.",
        );
      } finally {
        setLoading(false);
      }
    };

    verifyTransaction();
  }, [queryData]);

  // --- १. LOADING STATE ---
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">
            Verifying payment status with eSewa securely...
          </p>
        </div>
      </div>
    );
  }

  // --- २. VERIFICATION FAILED / ERROR STATE ---
  if (!isVerified || errorMsg) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
            <svg
              className="h-8 w-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Verification Failed
          </h2>
          <p className="text-slate-500 mb-6">
            {errorMsg || "We couldn't securely validate this payment."}
          </p>
          <Link
            to="/"
            className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-xl transition duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // --- ३. VERIFIED SUCCESS STATE (तपाईँले खोज्नुभएको मुख्य UI) ---
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
        {/* Success Icon */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* १. STATUS DEKHAUNE THAU */}
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Payment Successful!
        </h2>
        <p className="text-slate-500 mb-6">
          Your transaction has been successfully processed.
        </p>

        {/* Details Box */}
        <div className="bg-slate-50 rounded-xl p-4 text-left mb-6 space-y-3 border border-slate-100">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 font-medium">Payment Method</span>
            <span className="text-slate-800 font-semibold px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs">
              eSewa ePay
            </span>
          </div>

          {/* २. TRANSACTION ID DEKHAUNE THAU */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 font-medium">
              Transaction ID / Ref ID
            </span>
            <span className="text-slate-800 font-mono font-medium">
              {refId}
            </span>
          </div>

          {/* ३. AMOUNT DEKHAUNE THAU */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 font-medium">Amount Paid</span>
            <span className="text-green-600 font-bold text-base">
              Rs. {paidAmount}
            </span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500 font-medium">Date</span>
            <span className="text-slate-800 font-medium">{today}</span>
          </div>

          {/* Status badge in table */}
          <div className="flex justify-between items-center text-sm pt-2 border-t border-dashed border-slate-200">
            <span className="text-slate-500 font-medium">Status</span>
            <span className="text-green-600 font-semibold flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
              COMPLETED
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2">
          <Link
            to="/dashboard"
            className="block w-full text-center bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition duration-200"
          >
            Go to Dashboard
          </Link>
          <Link
            to="/"
            className="block w-full text-center bg-white hover:bg-slate-50 text-slate-600 font-medium py-3 px-4 rounded-xl border border-slate-200 transition duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
