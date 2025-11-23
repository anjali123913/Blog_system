import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import BlogPage from "./pages/BlogPage";
import ReadBlogPage from "./pages/ReadBlogPage";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { AnimatePresence } from "framer-motion";
import ScrollToTop from "./ScrollToTop";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />   {/* <-- yaha add kiya */}
      <Header setOpen={setOpen} />
      <AnimatePresence>
        <Sidebar open={open} setOpen={setOpen} />
      </AnimatePresence>

      <Routes>
        <Route path="/" element={<BlogPage />} />
        <Route path="/blog/:id/:docId" element={<ReadBlogPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
