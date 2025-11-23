import React from "react";
import { Menu } from "lucide-react";
import logo from "../assets/logo.jpeg"
import { Link } from "react-router-dom";
export default function Header({ setOpen }) {
return (
<header className="w-full fixed top-0 left-0 z-50 px-4 h-16 flex items-center justify-between bg-black/80 backdrop-blur-lg border-b border-white/10">
<Link to={"/"}>

<div className="flex items-center gap-3">
<img src={logo} alt="logo" className="w-10 h-10" />
<span className="text-2xl font-bold text-orange-500">VyomGrud</span>
</div></Link>

<nav className="hidden md:flex gap-8 text-sm text-gray-300">
<a href="#" className="hover:text-white transition">Orange Flex</a>
<a href="#" className="hover:text-white transition">Orange Flex Travel</a>
<a href="#" className="hover:text-white transition">Blog</a>
<a href="#" className="hover:text-white transition">Pomoc</a>
</nav>

<button onClick={() => setOpen(true)} className="md:hidden">
<Menu className="w-6 h-6 text-white" />
</button>
</header>
);
}