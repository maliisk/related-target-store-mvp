import React, { useState } from "react";
import { HiOutlineMenu, HiX } from "react-icons/hi";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md px-4 md:px-6 py-4">
      <br />
      <br />
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* LOGO */}
        <div className="text-xl font-bold text-gray-800 whitespace-nowrap">
          Related Store
        </div>

        {/* ARAMA */}
        <div className="flex-grow md:max-w-xl w-full md:mx-auto order-3 md:order-none">
          <input
            type="text"
            placeholder="Ürün ara..."
            className="w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* 🔔 NOTIFICATION MOUNT (Desktop) */}
        <div
          id="vl-notification-mount"
          className="hidden md:flex items-center"
          aria-hidden="true"
        />

        {/* MENU ICON (Mobile) */}
        <div className="md:hidden order-2">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-700 text-2xl focus:outline-none"
          >
            {isMobileMenuOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>

        {/* MENÜ (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">
            Ana Sayfa
          </a>
          <div className="relative group">
            <button className="text-gray-700 font-medium hover:text-blue-600 focus:outline-none">
              Kategoriler
            </button>
            <div className="absolute hidden group-hover:block bg-white shadow-md rounded mt-2 py-2 z-10">
              <a
                href="#"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Telefon
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Bilgisayar
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Aksesuar
              </a>
            </div>
          </div>
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">
            Hakkımızda
          </a>
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">
            İletişim
          </a>
          <button className="px-4 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded">
            Giriş Yap
          </button>
          <button className="px-4 py-1 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded">
            Üye Ol
          </button>
        </div>
      </div>

      {/* MOBILE MENÜ */}
      {isMobileMenuOpen && (
        <div className="mt-4 md:hidden space-y-3">
          <a
            href="#"
            className="block text-gray-700 font-medium hover:text-blue-600"
          >
            Ana Sayfa
          </a>
          <div>
            <p className="text-gray-700 font-medium mb-1">Kategoriler</p>
            <ul className="ml-3 space-y-1 text-sm">
              <li>
                <a href="#" className="text-gray-700 hover:text-blue-600">
                  Telefon
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-blue-600">
                  Bilgisayar
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-blue-600">
                  Aksesuar
                </a>
              </li>
            </ul>
          </div>
          <a
            href="#"
            className="block text-gray-700 font-medium hover:text-blue-600"
          >
            Hakkımızda
          </a>
          <a
            href="#"
            className="block text-gray-700 font-medium hover:text-blue-600"
          >
            İletişim
          </a>
          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded">
              Giriş Yap
            </button>
            <button className="flex-1 px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded">
              Üye Ol
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
