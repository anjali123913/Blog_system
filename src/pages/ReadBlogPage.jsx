// pages/ReadBlogPage.jsx
import React, { useState } from "react";

import Promo from "../components/read_blog/Promo";
import BlogContent from "../components/read_blog/BlogContent";
import Footer from "../components/read_blog/Footer";
import Header from "../components/Header";
import { AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { useParams } from "react-router-dom";

const ReadBlogPage = () => {

  return (
    <div className="bg-black min-h-screen mt-16">
      <BlogContent  /> {/* 3️⃣ Third screenshot */}
      <Promo /> {/* 2️⃣ Second screenshot */}
      <Footer /> {/* 1️⃣ First screenshot */}
    </div>
  );
};

export default ReadBlogPage;
