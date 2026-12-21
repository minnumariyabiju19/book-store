
import React from 'react'
import { Link } from 'react-router-dom'
import { FaCheckCircle, FaBookOpen, FaHome } from 'react-icons/fa'

function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-lg w-full text-center">

        <FaCheckCircle className="text-green-500 text-7xl mx-auto mb-5" />

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mb-6">
          Your payment has been completed successfully.
        </p>

        <div className="bg-green-50 rounded-xl p-5 mb-6">
          <FaBookOpen className="text-green-600 text-4xl mx-auto mb-3" />

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Thank You for Your Purchase!
          </h2>

          <p className="text-gray-600 text-sm">
            Your book is ready. Enjoy reading and happy learning!
          </p>
        </div>

        <p className="text-sm text-green-600 font-medium mb-7">
          ✓ Secure payment completed
        </p>

        <Link
          to="/"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg inline-flex items-center gap-2 transition"
        >
          <FaHome />
          Back to Home
        </Link>

      </div>

    </div>
  )
}

export default PaymentSuccess
