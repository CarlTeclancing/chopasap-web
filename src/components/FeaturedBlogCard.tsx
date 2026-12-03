import { useNavigate } from "react-router";
import { COLORS } from "../constants/constants";
import { Calendar, User } from "lucide-react";

interface FeaturedBlogCardProps {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
}

const FeaturedBlogCard: React.FC<FeaturedBlogCardProps> = ({
  id,
  title,
  excerpt,
  category,
  date,
  author,
  image,
  readTime,
}) => {
  const navigate = useNavigate();

  return (
    <article className="mb-16 overflow-hidden rounded-3xl border border-[#2D0050]/10 bg-white p-5 shadow-sm sm:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
        <div
          className="h-64 cursor-pointer overflow-hidden rounded-2xl md:h-96"
          onClick={() => navigate(`/blog/${id}`)}
        >
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <span
              className="px-4 py-2 rounded-full text-white text-sm font-semibold"
              style={{ backgroundColor: COLORS.brown }}
            >
              {category}
            </span>
            <span className="flex items-center gap-1 text-sm text-[#2D0050]/55">
              <Calendar className="w-4 h-4" />
              {date}
            </span>
          </div>
          <h2
            className="mb-4 cursor-pointer text-3xl font-extrabold leading-tight text-[#2D0050] hover:text-[#F06000] md:text-4xl"
            onClick={() => navigate(`/blog/${id}`)}
          >
            {title}
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-[#2D0050]/65">
            {excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-[#2D0050]/55">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {author}
              </span>
              <span>{readTime}</span>
            </div>
            <button
              onClick={() => navigate(`/blog/${id}`)}
              className="rounded-full px-6 py-3 font-bold text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: COLORS.brown }}
            >
              Read Article
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default FeaturedBlogCard;
