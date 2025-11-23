// BlogContent.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function BlogContent() {
  const { id, docId } = useParams(); // documentId from URL
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(docId);
  const API_BASE = "https://blog-backend-jaiy.onrender.com";

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(
          `${API_BASE}/api/blogs?filters[documentId][$eq]=${docId}&populate=*`
        );
        const data = await res.json();
        console.log(data);
        const raw = data?.data?.[0];

        if (!raw) {
          setBlog(null);
          setLoading(false);
          return;
        }

        const a = raw;

        setBlog({
          id: raw.id,
          title: a.title,
          description: a.description,
          content: a.content,
          createdAt: a.createdAt,
          updatedAt: a.updatedAt,
          publishedAt: a.publishedAt,

          // Thumbnail
          thumbnail: a?.thumbnail?.url ? API_BASE + a?.thumbnail?.url : null,

          // Gallery (Multiple images)
          gallery: a.gallery?.data?.map((img) => API_BASE + img.url) || [],

          category: a.category || "No Category",
        });

        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading)
    return <h2 className="text-white text-center mt-20">Loading...</h2>;
  if (!blog)
    return <h2 className="text-white text-center mt-20">Blog not found</h2>;

  return (
    <div className="text-white p-5 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-8">{blog.title}</h1>

      {blog?.thumbnail && (
        <img
          src={blog?.thumbnail}
          className="rounded-xl mb-8 w-full h-[400px] object-cover"
          alt={blog?.title}
        />
      )}

      <p className="text-gray-400 mb-4 ">
        Category: {blog.category} • Published: {blog.publishedAt?.split("T")[0]}
      </p>

      {/* Gallery Images */}
      {blog?.gallery?.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {blog.gallery.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Gallery ${i + 1}`}
              className="rounded-lg w-full object-cover"
            />
          ))}
        </div>
      )}

      <div
        className="prose prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      ></div>
    </div>
  );
}
