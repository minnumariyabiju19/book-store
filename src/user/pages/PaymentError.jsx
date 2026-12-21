
import React from 'react'
import { Link } from 'react-router-dom'
import { FaTimesCircle, FaRedo, FaHome } from 'react-icons/fa'

function PaymentError() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-lg w-full text-center">

        <FaTimesCircle className="text-red-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Payment Failed!
        </h1>

        <p className="text-gray-500 mb-6">
          Unfortunately, your payment could not be completed.
        </p>

        <div className="bg-red-50 rounded-xl p-5 mb-6">

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Oops! Something Went Wrong
          </h2>

          <p className="text-gray-600 text-sm">
            Your transaction was unsuccessful or cancelled.
            Please try again to complete your purchase.
          </p>

        </div>

        <p className="text-sm text-red-500 font-medium mb-7">
          ✕ Payment not completed
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">

          <Link
            to="/books"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition"
          >
            <FaRedo />
            Try Again
          </Link>

          <Link
            to="/"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition"
          >
            <FaHome />
            Home
          </Link>

        </div>

      </div>

    </div>
  )
}

export default PaymentError
