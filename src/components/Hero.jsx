import React, { useState } from "react";
import { Search } from "lucide-react";

export default function Hero() {
    const [search,setSearch]=useState("");
    console.log(search)
return (
<section className="pt-44 pb-20 text-center px-4 max-w-3xl mx-auto">
<h1 className="font-bold text-[92px] leading-[106px] text-[#EEEEEE] font-helvetica">Blog</h1>
<p className="font-bold text-[32px] leading-[40px] mt-[24px] text-[#EEEEEE] font-helvetica">
Chcesz poczytać coś do kawki? Tutaj znajdziesz smartfonowe porady,
inspiracje, zielone ciekawostki, nowinki technologiczne i inne
życiowe przydasie – od Orange Flex dla Ciebie.
</p>

<div className="my-16 max-w-xl mx-auto relative">
<Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#EEEEEE] w-5 h-5" />
<input
type="text"
placeholder="Wpisz, czego szukasz"
onChange={(e)=>setSearch(e.target.value)}
value={search}
className="w-full bg-transparent border border-[#cecaca] placeholder:text-[#c0bebe] rounded-xl py-3 pl-12 pr-4 text-[#d1cece] focus:outline-none focus:border-orange-500"
/>
</div>
</section>
);
}
