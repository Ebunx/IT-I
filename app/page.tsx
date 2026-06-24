import Image from "next/image";
import Navbar from "./components/Navbar";
import Store from "./components/store";
import Footer from "./components/Footer";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="bg-gray-100">
      <div className="py-12 px-4 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
          <span className="text-4xl">🛍️</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">ACME STORE</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Shop the latest styles and discover curated products with fast checkout.
        </p>
      </div> 
      <Store />
   
    </div>
  );
}
