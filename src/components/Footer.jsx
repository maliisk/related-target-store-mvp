import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* İletişim Formu */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Bize Ulaşın</h3>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Adınız"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-700"
            />
            <input
              type="email"
              placeholder="E-posta"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-700"
            />
            <textarea
              placeholder="Mesajınız"
              rows="3"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-700"
            ></textarea>
            <button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded text-white font-medium w-full"
            >
              Gönder
            </button>
          </form>
        </div>

        {/* Harita */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Mağaza Konumu</h3>
          <div className="w-full h-64 rounded overflow-hidden border border-gray-700">
            <iframe
              title="Harita"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.136998921307!2d28.978358115321813!3d41.008237679300714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9ca3c7f1b07%3A0xc8f756d98c1d70b9!2sAyasofya!5e0!3m2!1str!2str!4v1689426725460!5m2!1str!2str"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Hakkımızda ve Sosyal */}
        <div className="flex flex-col justify-start">
          <h3 className="text-xl font-semibold mb-4">Hakkımızda</h3>
          <p className="text-gray-400 mb-4">
            Related Store, Apple ürünlerinde uzmanlaşmış, müşteri memnuniyetine
            önem veren bir e-ticaret platformudur. Kaliteyi ve şıklığı bir arada
            sunar.
          </p>
          <h4 className="text-lg font-semibold mb-2">Bizi Takip Edin</h4>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <a href="#" className="hover:text-pink-400">
              📷 Instagram
            </a>
            <a href="#" className="hover:text-pink-400">
              🐦 Twitter
            </a>
            <a href="#" className="hover:text-pink-400">
              👍 Facebook
            </a>
          </div>
        </div>
      </div>

      <hr className="my-6 border-gray-700 mx-6" />

      <p className="text-center text-gray-400 text-sm px-4">
        &copy; 2025 Related Store - Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
