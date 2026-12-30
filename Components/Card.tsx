import Link from "next/link";
import React from "react";
import { FaEye, FaThumbsUp, FaThumbsDown, FaArrowRight } from "react-icons/fa6";

interface CardItem {
  id: number;
  image?: any;
  heading: string;
  desc: string;
  icon?: React.ReactNode;
}

interface ArticlePost {
  id: number;
  title: string;
  body: string;
  tags?: string[];
  views: number;
  reactions?: {
    likes: number;
    dislikes: number;
  };
}

interface CardProps {
  cardDetail?: CardItem[];
  featuresData?: CardItem[];
  articles?: {
    posts?: ArticlePost[];
  };
}

function Card({ cardDetail, featuresData, articles }: CardProps) {
  return (
    <div>
      {/* Featured Places Cards */}
      {cardDetail && (
        <section className="cardDetail">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {cardDetail.map((item) => (
              <Link
                key={item.id}
                href={`/search/${encodeURIComponent(item.heading)}`}
                className="h-[250px] bg-white rounded-md flex flex-col items-center shadow-2xl overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <img
                  src={item.image?.src || item.image}
                  alt="images-of-mumbai"
                  className="w-full h-[140px] object-cover rounded-t-md"
                />
                <h2 className="text-lg font-semibold text-gray-700 pb-1 pt-2 text-center">
                  {item.heading}
                </h2>
                <p className="text-sm text-gray-600 leading-4 px-2 pt-1 text-center">
                  {item.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Feature Highlights Section */}
      {featuresData && (
        <section className="featuresData">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuresData.map((item) => {
              const targetUrl =
                item.id === 1 ? "/places" : item.id === 2 ? "/articles" : "/search";

              return (
                <Link
                  key={item.id}
                  href={targetUrl}
                  className="group bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 cursor-pointer"
                >
                  <div className="text-blue-700 text-3xl sm:text-4xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white p-3.5 sm:p-4 rounded-2xl transition-colors shrink-0 shadow-2xs">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-gray-800 group-hover:text-blue-700 transition-colors">
                      {item.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Articles Section */}
      {articles?.posts && (
        <section className="articles-section">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.posts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 border border-gray-100"
              >
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full capitalize"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 hover:text-blue-700 transition-colors">
                    {item.title}
                  </h3>

                  {/* Body */}
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-6">
                    {item.body}
                  </p>
                </div>

                {/* Footer with stats & Read More button */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <FaEye className="text-blue-600" />
                      {item.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaThumbsUp className="text-blue-600" />
                      {item.reactions?.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaThumbsDown className="text-gray-400" />
                      {item.reactions?.dislikes}
                    </span>
                  </div>

                  <Link href={`/articles/${item.id}`}>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors shadow-xs cursor-pointer">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Card;
