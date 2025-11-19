"use client";
import React from "react";

const SignUpModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center px-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8 relative">

        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold text-center">Create Account</h2>
        <p className="text-gray-600 text-center mt-1 mb-6">
          Sign up to get started
        </p>

        <form className="space-y-4">

          <input
            type="text"
            className="w-full border rounded-lg p-3"
            placeholder="Full Name"
          />

          <input
            type="email"
            className="w-full border rounded-lg p-3"
            placeholder="Email"
          />

          <input
            type="password"
            className="w-full border rounded-lg p-3"
            placeholder="Password"
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg">
            Create Account
          </button>
        </form>

      </div>
    </div>
  );
};

export default SignUpModal;
