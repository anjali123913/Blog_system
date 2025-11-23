import React from "react";

export default function BlogCard({ title }) {
return (
<div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
<div className="h-40 bg-gray-800 rounded-xl mb-4"></div>
<h2 className="text-xl font-semibold mb-2">{title}</h2>
<p className="text-gray-400 text-sm">Short description here...</p>
</div>
);
}
