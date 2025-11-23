import Hero from "../components/Hero";
import Slider from "../components/Slider";
import { useQuery } from "@tanstack/react-query";

export default function BlogPage() {
  const { data: blogs, isLoading } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await fetch("https://blog-backend-jaiy.onrender.com/api/blogs?populate=*");
      const json = await res.json();
      return json.data;
    },
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <Hero/>
      {isLoading ? (
        <p className="p-6">Loading...</p>
      ) : (
        <Slider title="Latest Blogs" items={blogs} />
      )}
    </div>
  );
}
