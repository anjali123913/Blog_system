// components/Promo.jsx
import React from "react";
import promo from "../../assets/promo.png";
import { Facebook, Linkedin, Twitter } from "lucide-react";

const Promo = () => {
  return (
    <section className="px-6 md:px-20 mt-16 pb-20 max-w-5xl mx-auto text-white">
      {/* PROMO BOX */}
      <div
        className="relative border border-orange-500 rounded-3xl px-6 pt-6  flex flex-col md:flex-row
        items-center justify-between overflow-hidden bg-black/60"
      >
        {/* CONTENT */}
        <div className="relative z-10 space-y-3 mb-6 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold">Pierwszy raz Flex?</h2>

          <p className="text-gray-300 max-w-lg text-lg">
            Zazdro! Subskrypcja w apce to złoto, a z promkami na start to już w
            ogóle 11/10.
          </p>

          <button className="bg-black/70 border border-gray-400 px-6 py-3 rounded-xl hover:bg-black">
            Tap do promek
          </button>
        </div>

        {/* PHONE IMAGE */}
        <div>
          <img
            src={promo}
            className="relative z-10  w-full h-full drop-shadow-xl"
            alt="mobile promo"
          />
        </div>
      </div>

      {/* LIKE */}
      <div className="bg-[#121212] p-5 rounded-xl flex justify-between items-center mt-6">
        <p className="text-xl">Podobało się?</p>
        <button className="bg-orange-600 text-black px-6 py-2 rounded-xl text-lg">
          Lubię to (0)
        </button>
      </div>

      {/* SHARE */}
      <div className="flex items-center justify-between bg-[#121212] p-5 rounded-xl mt-4">
        <p className="text-xl mb-3">Udostępnij</p>

        <div className="flex gap-6 text-3xl text-white">
          <Facebook className="w-8 h-8 cursor-pointer hover:text-orange-500 transition" />
          <Linkedin className="w-8 h-8 cursor-pointer hover:text-orange-500 transition" />
          <Twitter className="w-8 h-8 cursor-pointer hover:text-orange-500 transition" />
        </div>
      </div>
    </section>
  );
};

export default Promo;
