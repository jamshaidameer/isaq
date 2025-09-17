import Link from "next/link";
import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-800 p-4 flex justify-center gap-4 z-50 shadow-lg">
      <Link href="/">
        <button className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-white">
          ہوم
        </button>
      </Link>
      <Link href="/about">
        <button className="bg-purple-500 hover:bg-purple-600 px-3 py-1 rounded text-white">
          تعارف
        </button>
      </Link>
      <Link href="/services">
        <button className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded text-white">
          خدمات
        </button>
      </Link>
      <Link href="/contact">
        <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white">
          رابطہ
        </button>
      </Link>
    </nav>
  );
};

export default Navbar;
