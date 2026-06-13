import React from "react";
import { Link } from "react-router-dom";

const Failure = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-slate-100">
        {/* Error Icon Wrapper */}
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
          Payment Failed
        </h2>
        <p className="text-slate-500 mb-6">
          We couldn't process your transaction. This can happen due to
          insufficient funds, an expired session, or cancellation.
        </p>

        {/* Help/Notice Box */}
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-left mb-6 flex items-start space-x-3">
          <svg
            className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <div className="text-xs text-amber-800 leading-relaxed">
            <strong>What to do next?</strong> Please verify your eSewa wallet
            balance or try initiating the transaction again. If your money was
            deducted, it will automatically revert within 24 hours.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Link
            to="/checkout"
            className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-xl transition duration-200"
          >
            Try Paying Again
          </Link>
          <Link
            to="/support"
            className="block w-full text-center bg-white hover:bg-slate-50 text-slate-600 font-medium py-3 px-4 rounded-xl border border-slate-200 transition duration-200"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Failure;
