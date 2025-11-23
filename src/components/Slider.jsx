// import React, { useRef, useState, useEffect } from "react";
// import { ArrowRight } from "lucide-react";
// import { Link } from "react-router-dom";

// const demoBlogs = [
//   {
//     image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
//     title: "Exploring the Hidden Beaches of Bali",
//     date: "18 Nov 2025",
//   },
//   {
//     image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
//     title: "Top 10 Mountain Peaks to Hike This Winter",
//     date: "10 Nov 2025",
//   },
//   {
//     image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
//     title: "A Complete Guide to Solo Backpacking in Europe",
//     date: "05 Nov 2025",
//   },
//   {
//     image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
//     title: "Street Foods Around the World You Must Try",
//     date: "30 Oct 2025",
//   },
//   {
//     image: "https://images.unsplash.com/photo-1441716844725-09cedc13a4e7",
//     title: "Why Japan Should Be Your Next Travel Destination",
//     date: "22 Oct 2025",
//   },
// ];

// export default function Slider({
//   title = "hello",
//   buttonText = "Więcej",
//   items = demoBlogs,
// }) {
//   const sliderRef = useRef(null);
//   const [scrollPosition, setScrollPosition] = useState(0);
//   const [maxScroll, setMaxScroll] = useState(0);

//   const updateScrollInfo = () => {
//     if (sliderRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
//       setScrollPosition(scrollLeft);
//       setMaxScroll(scrollWidth - clientWidth);
//     }
//   };

//   useEffect(() => {
//     updateScrollInfo();

//     // Update on window resize
//     window.addEventListener("resize", updateScrollInfo);
//     return () => window.removeEventListener("resize", updateScrollInfo);
//   }, []);

//   const scrollLeft = () => {
//     if (sliderRef.current) {
//       sliderRef.current.scrollLeft -= 350;
//       // Update position after scroll
//       setTimeout(updateScrollInfo, 100);
//     }
//   };

//   const scrollRight = () => {
//     if (sliderRef.current) {
//       sliderRef.current.scrollLeft += 350;
//       // Update position after scroll
//       setTimeout(updateScrollInfo, 100);
//     }
//   };

//   const handleScroll = () => {
//     updateScrollInfo();
//   };

//   // Calculate scroll indicator width
//   const scrollIndicatorWidth =
//     maxScroll > 0 ? (scrollPosition / maxScroll) * 100 + 33 : 33;

//   return (
//     <section className="w-full py-10 px-4 md:px-10 bg-[#1A1A1A] text-white">
//       {/* Top Heading Row */}
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-[42px] md:text-[56px] font-extrabold leading-tight text-white">
//           {title}
//         </h2>
//         <button className="border border-white/40 rounded-xl px-5 py-2 hover:bg-white hover:text-black transition">
//           {buttonText}
//         </button>
//       </div>

//       {/* Slider Container */}
//       <div className="relative">
//         {/* Left Scroll Button */}
//         <button
//           onClick={scrollLeft}
//           disabled={scrollPosition <= 0}
//           className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 text-center px-3 border border-white  rounded-full transition-all ${
//             scrollPosition <= 0
//               ? "bg-white/10 cursor-not-allowed opacity-50"
//               : "cursor-pointer bg-black backdrop-blur-md"
//           }`}
//         >
//           <span className="text-white text-xl">‹</span>
//         </button>

//         {/* Right Scroll Button */}
//         <button
//           onClick={scrollRight}
//           disabled={scrollPosition >= maxScroll}
//           className={`absolute right-4 top-1/2 -translate-y-1/2 z-10  text-center px-3 border border-white rounded-full transition-all ${
//             scrollPosition >= maxScroll
//               ? " cursor-not-allowed opacity-50"
//               : " cursor-pointer bg-black backdrop-blur-md"
//           }`}
//         >
//           <span className="text-white text-xl">›</span>
//         </button>

//         {/* Scrollable Content */}
//         <div
//           ref={sliderRef}
//           onScroll={handleScroll}
//           className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
//           id="travel-slider-row"
//         >
//           {items.map((item, i) => (
//             <div
//               key={i}
//               className="w-[280px] md:w-[354px] h-[295px] relative rounded-2xl overflow-hidden bg-black/30 flex-shrink-0 group cursor-pointer"
//             >
//               {/* Background Image */}
//               <img
//                 src={item.image}
//                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                 alt="travel"
//               />

//               {/* Gradient Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

//               {/* Text */}
//               <div className="absolute bottom-6 left-6 right-6 text-white">
//                 <h3 className="text-lg font-semibold mb-2 leading-snug">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-300">{item.date}</p>
//               </div>

//               {/* Button */}
//               <Link to={`/blog/${item.title}`}>
//                 <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
//                   <ArrowRight className="text-black" />
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>

//         {/* Scrollbar Indicator */}
//         <div className="mt-4 w-full flex justify-center">
//           <div className="w-40 h-1 rounded-full bg-white/20 overflow-hidden">
//             <div
//               className="h-full bg-white/70 rounded-full transition-all duration-300"
//               style={{ width: `${Math.min(scrollIndicatorWidth, 100)}%` }}
//             ></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Slider({
  title = "Blogs",
  buttonText = "View All",
  items = [],
}) {
  const sliderRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);

  const updateScrollInfo = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setScrollPosition(scrollLeft);
      setMaxScroll(scrollWidth - clientWidth);
    }
  };

  useEffect(() => {
    updateScrollInfo();
    window.addEventListener("resize", updateScrollInfo);
    return () => window.removeEventListener("resize", updateScrollInfo);
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollLeft -= 350;
    setTimeout(updateScrollInfo, 100);
  };

  const scrollRight = () => {
    sliderRef.current.scrollLeft += 350;
    setTimeout(updateScrollInfo, 100);
  };

  const handleScroll = () => updateScrollInfo();

  const scrollIndicatorWidth =
    maxScroll > 0 ? (scrollPosition / maxScroll) * 100 + 33 : 33;
console.log(items)
  return (
    <section className="w-full py-10 px-4 md:px-10 bg-[#1A1A1A] text-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[42px] md:text-[56px] font-extrabold leading-tight">
          {title}
        </h2>

        <button className="border border-white/40 rounded-xl px-5 py-2 hover:bg-white hover:text-black transition">
          {buttonText}
        </button>
      </div>

      {/* Slider Container */}
      <div className="relative">
        {/* Left Scroll */}
        <button
          onClick={scrollLeft}
          disabled={scrollPosition <= 0}
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 text-center px-3 border border-white rounded-full ${
            scrollPosition <= 0
              ? "bg-white/10 cursor-not-allowed opacity-50"
              : "cursor-pointer bg-black"
          }`}
        >
          <span className="text-white text-xl">‹</span>
        </button>

        {/* Right Scroll */}
        <button
          onClick={scrollRight}
          disabled={scrollPosition >= maxScroll}
          className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 text-center px-3 border border-white rounded-full ${
            scrollPosition >= maxScroll
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer bg-black"
          }`}
        >
          <span className="text-white text-xl">›</span>
        </button>

        {/* Blog Cards */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        >
          {items?.map((blog) => {
            const details = blog;
            const image =
              details?.thumbnail?.url ||
              "https://via.placeholder.com/400x300";

            return (
              <div
                key={blog.id}
                className="w-[280px] md:w-[354px] h-[295px] relative rounded-2xl overflow-hidden flex-shrink-0 group cursor-pointer"
              >
                {/* Image */}
                <img
                  src={`${import.meta.env.VITE_REACT_BASE_URL}${image}`}
                  className="w-full h-full object-center group-hover:scale-105 transition-transform duration-300"
                  alt={details.title}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Text */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-lg font-semibold mb-2 leading-snug">
                    {details.title}
                  </h3>
                  <p className="text-sm text-gray-300">
                    {new Date(details.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Button */}
                <Link to={`/blog/${blog.id}/${blog.documentId}`}>
                  <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <ArrowRight className="text-black" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Scrollbar Indicator */}
        <div className="mt-4 w-full flex justify-center">
          <div className="w-40 h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-white/70 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(scrollIndicatorWidth, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
