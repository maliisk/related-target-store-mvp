import React, { useState } from "react";
import { HiOutlineMenu, HiX } from "react-icons/hi";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] backdrop-blur bg-white/90 border-b shadow-sm">
      {/* Üst satır: logo - arama - aksiyonlar */}
      <div className="px-4 md:px-6 py-3 pl-[var(--left-sidebar-w,0px)] pr-[var(--right-sidebar-w,0px)]">
        <div className="mx-auto max-w-7xl flex items-center gap-4 flex-wrap">
          {/* LOGO */}
          <div className="shrink-0 text-2xl font-extrabold tracking-tight text-gray-900">
            Related<span className="text-blue-600">Store</span>
          </div>

          {/* ARAMA */}
          <div className="flex-1 min-w-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Ürün ara…"
                className="w-full max-w-[560px] block rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          {/* 🔔 NOTIFICATION + Aksiyonlar */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div id="vl-notification-mount" className="min-w-[1px]" />
            <button className="px-4 py-2 text-sm rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800">
              Giriş Yap
            </button>
            <button className="px-4 py-2 text-sm rounded-full bg-blue-600 hover:bg-blue-700 text-white">
              Üye Ol
            </button>
          </div>

          {/* Mobile Menü Butonu */}
          <button
            onClick={() => setIsMobileMenuOpen((s) => !s)}
            className="md:hidden text-2xl text-gray-700 ml-auto"
            aria-label="Menü"
          >
            {isMobileMenuOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {/* Alt satır: NAVBAR */}
      <nav className="px-4 md:px-6 pb-3 pl-[var(--left-sidebar-w,0px)] pr-[var(--right-sidebar-w,0px)]">
        <div className="mx-auto max-w-7xl">
          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-2">
            {[
              { label: "Ana Sayfa", href: "#" },
              {
                label: "Kategoriler",
                href: "#",
                children: ["Telefon", "Bilgisayar", "Aksesuar"],
              },
              { label: "Hakkımızda", href: "#" },
              { label: "İletişim", href: "#" },
            ].map((item) => (
              <li key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-700 hover:bg-blue-50 transition"
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="absolute left-0 top-full hidden group-hover:block mt-1 rounded-xl border bg-white shadow-lg min-w-[180px] overflow-hidden">
                    {item.children.map((sub) => (
                      <a
                        key={sub}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menü İçeriği */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t">
              <ul className="py-3 space-y-1">
                <li>
                  <a
                    href="#"
                    className="block px-2 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Ana Sayfa
                  </a>
                </li>
                <li className="px-2">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Kategoriler
                  </p>
                  <ul className="pl-3 space-y-1">
                    {["Telefon", "Bilgisayar", "Aksesuar"].map((s) => (
                      <li key={s}>
                        <a
                          href="#"
                          className="block px-2 py-1 rounded text-sm text-gray-700 hover:bg-gray-50"
                        >
                          {s}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  <a
                    href="#"
                    className="block px-2 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Hakkımızda
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="block px-2 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    İletişim
                  </a>
                </li>
                <li className="px-2 pt-2 flex gap-3">
                  <button className="flex-1 px-4 py-2 text-sm rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800">
                    Giriş Yap
                  </button>
                  <button className="flex-1 px-4 py-2 text-sm rounded-full bg-blue-600 hover:bg-blue-700 text-white">
                    Üye Ol
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
