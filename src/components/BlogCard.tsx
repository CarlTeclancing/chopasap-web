import { useNavigate } from "react-router";
import { COLORS } from "../constants/constants";

interface BlogCardProps {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  id,
  title,
  excerpt,
  category,
  date,
  image,
  readTime,
}) => {
  const navigate = useNavigate();

  return (
    <article className="overflow-hidden rounded-3xl border border-[#2D0050]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="h-48 cursor-pointer overflow-hidden"
        onClick={() => navigate(`/blog/${id}`)}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="p-5 md:p-6">
        <div className="mb-3 flex items-center justify-between">
          <span
            className="rounded-full px-3 py-1 text-xs font-bold text-white"
            style={{ backgroundColor: COLORS.brown }}
          >
            {category}
          </span>
          <span className="text-xs text-[#2D0050]/50">{readTime}</span>
        </div>
        <h3
          className="mb-2 cursor-pointer text-lg font-bold leading-snug text-[#2D0050] hover:text-[#F06000]"
          onClick={() => navigate(`/blog/${id}`)}
        >
          {title}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[#2D0050]/65">
          {excerpt}
        </p>
        <div className="flex items-center justify-between border-t border-[#2D0050]/10 pt-4">
          <span className="text-xs text-[#2D0050]/50">{date}</span>
          <button
            onClick={() => navigate(`/blog/${id}`)}
            className="text-sm font-bold transition-all duration-200 hover:gap-2"
            style={{ color: COLORS.brown }}
          >
            Read More →
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
