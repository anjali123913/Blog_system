// components/Footer.jsx
import React from "react";
import footer from "../../assets/footer.png"
import { QrCode, Store, Smartphone, Badge } from "lucide-react";

const Footer = () => {
  return (
    <section className="pl-20 h-[100vh] flex flex-col md:flex-row items-center justify-between py-16 bg-black text-white">
      
      {/* LEFT TEXT */}
      <div className="md:w-1/2 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Zacznij przygodę <br /> z Orange Flex
        </h1>

        <p className="text-gray-300 text-lg">
          Tutaj najlepsze zaczyna się od apki. Wypróbuj i korzystaj, jak długo chcesz.
        </p>

     <div className="flex items-center gap-4">

  {/* QR Code (Correct Icon Available) */}
  <div className="w-36 h-36 bg-white text-black p-4 rounded-lg flex items-center justify-center">
    <QrCode className="w-full h-full" />
  </div>

  <div className="space-y-4">
    {/* Play Store Alternative */}
    <div className="w-36 h-12  rounded-lg border border-white flex items-center justify-center shadow">
      <Smartphone className="w-6 h-6" />
      <span className="ml-2 font-semibold">Google Play</span>
    </div>

    {/* Huawei Alternative */}
    <div className="w-36 h-12  rounded-lg border border-white flex items-center justify-start pl-3 shadow">
      <Badge className="w-6 h-6" />
      <span className="ml-2 font-semibold">Huawei</span>
    </div>

    {/* App Store Alternative */}
    <div className="w-36 h-12 border border-white rounded-lg flex items-center justify-center shadow">
      <Store className="w-6 h-6" />
      <span className="ml-2 font-semibold">App Store</span>
    </div>
  </div>

</div>
      </div>

      {/* RIGHT PHONE IMAGE */}
      <div className="md:w-1/2 w-full md:h-full h-[500px]  flex justify-center mt-10 md:mt-0">
        <img
          src={footer}
          className="w-full h-full"
        />
      </div>

    </section>
  );
};

export default Footer;
