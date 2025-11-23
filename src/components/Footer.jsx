export default function Footer() {
  return (
    <footer className="w-full bg-black text-[#eeeeee] px-6 md:px-16 lg:px-28 py-20 font-helvetica">
      {/* Top Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
        <div className="space-y-4 text-sm">
          <p className="font-semibold">Roczna subskrypcja Orange Flex</p>
          <p>Pierwszy raz Flex?</p>
          <p>Polecaj i zarabiaj</p>
          <p>Klub Flex</p>
        </div>

        <div className="space-y-4 text-sm">
          <p className="font-semibold">Orange Flex Travel</p>
        </div>

        <div className="space-y-4 text-sm">
          <p className="font-semibold flex items-center gap-1">Flex 🧡 klimat</p>
          <p>Flex na skróty</p>
          <p>Blog</p>
          <p>Pomoc</p>
        </div>

        {/* Social Section */}
        <div>
          <p className="font-semibold mb-4 text-lg">Dołącz do nas</p>
          <div className="flex items-center gap-6 text-2xl">
            <i className="fa-brands fa-tiktok"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>

      {/* Middle Links */}
      <div className="flex flex-wrap gap-6 text-xs mb-16 opacity-80">
        <span>Regulaminny i cenniki</span>
        <span>Ważne komunikaty</span>
        <span>Dane</span>
        <span>Polityka prywatności</span>
        <span>Bez barier</span>
        <span>Zmień ustawienia cookies</span>
      </div>

      {/* Bottom Row */}
      <div className="flex flex-wrap justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 text-black font-bold px-2 py-1 rounded-sm">orange</div>
          <p className="opacity-80 text-xs">©2025 Orange Polska S.A. Wszystkie prawa zastrzeżone.</p>
        </div>

        <div className="flex gap-4 text-sm">
          <button className="border border-[#444] px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/10">
            <span>🌐</span> Polski
          </button>
          <button className="border border-[#444] px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/10">
            <span>☀️</span> Tryb jasny
          </button>
        </div>
      </div>
    </footer>
  );
}
