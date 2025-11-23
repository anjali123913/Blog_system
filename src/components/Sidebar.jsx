import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function Sidebar({ open, setOpen }) {
return (
<>
{open && (
<motion.aside
initial={{ x: "-100%" }}
animate={{ x: 0 }}
exit={{ x: "-100%" }}
transition={{ duration: 0.3 }}
className="fixed top-0 left-0 w-72 h-full bg-black text-white p-6 z-[999] border-r border-white/10"
>
<div className="flex justify-between items-center mb-8">
<span className="text-xl font-semibold text-orange-500">flex</span>
<button onClick={() => setOpen(false)}>
<X className="w-6 h-6" />
</button>
</div>

<ul className="flex flex-col gap-6 text-gray-300">
<li className="hover:text-white transition">Orange Flex</li>
<li className="hover:text-white transition">Plany Orange Flex</li>
<li className="hover:text-white transition">Usługi</li>
<li className="hover:text-white transition">Promocje</li>
<li className="hover:text-white transition">Blog</li>
<li className="hover:text-white transition">Pomoc</li>
</ul>

<div className="absolute bottom-6 left-0 w-full px-6">
<button className="w-full py-2 rounded-xl bg-gray-800 border border-gray-700 text-sm">
🌞 Tryb jasny
</button>
</div>
</motion.aside>
)}
</>
);
}