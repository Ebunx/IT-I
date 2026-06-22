"use client";

import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, getTotal, clearCart } = useCart();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = getTotal();

  const handlePaystackPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !fullName || !phone) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      // Initialize Paystack payment
      const PaystackPop = (window as any).PaystackPop;
      
      if (!PaystackPop) {
        setError("Paystack failed to load. Please refresh and try again.");
        setLoading(false);
        return;
      }

      PaystackPop.setup({
        key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
        email: email,
        amount: total * 100, // Amount in kobo (multiply by 100)
        onClose: function () {
          setLoading(false);
          alert("Payment window closed.");
        },
        onSuccess: function (response: any) {
          setLoading(false);
          alert(`Payment successful! Reference: ${response.reference}`);
          
          // Clear cart after successful payment
          clearCart();
          
          // Redirect or show success message
          window.location.href = "/";
        },
      });

      PaystackPop.openIframe();
    } catch (err) {
      setError("Payment initialization failed");
      setLoading(false);
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      {/* Order Summary */}
      <div className="mb-6 pb-6 border-b">
        <h3 className="font-semibold mb-4">Order Summary</h3>
        <div className="space-y-2">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.title.substring(0, 30)}...</span>
              <span>
                ₦{(item.price * item.quantity).toLocaleString()} ({item.quantity}x)
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>₦{total.toLocaleString()}</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Checkout Form */}
      <form onSubmit={handlePaystackPayment} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 701 234 5678"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading || cart.length === 0}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? "Processing..." : `Pay ₦${total.toLocaleString()}`}
        </button>
      </form>

      {/* Paystack Script */}
      <script src="https://js.paystack.co/v1/inline.js" async />
    </div>
  );
}
