import Link from "next/link";
import { FaArrowLeft, FaEye, FaThumbsUp, FaThumbsDown } from "react-icons/fa6";
type Props = {
  params: Promise<{ id: string }>;
};

async function articleDetail({ params }: Props) {
  const { id } = await params;

  const detailResponse = await fetch(`https://dummyjson.com/posts/${id}`);
  const detail = await detailResponse.json();

  return (
    <main className="min-h-screen bg-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold mb-6 transition cursor-pointer"
        >
          <FaArrowLeft /> Back to Articles
        </Link>

        <article className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 border border-gray-100">
          <div className="flex flex-wrap gap-2 mb-4">
            {detail?.tags?.map((tag: string, index: number) => {
              return (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full capitalize"
                >
                  #{tag}
                </span>
              );
            })}
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold text-gray-700 mb-6 leading-tight">
            {detail.title}
          </h1>

          <div className="flex items-center gap-6 py-4 border-y border-gray-200 text-sm text-gray-600 mb-8">
            <span className="flex items-center gap-1.5 font-medium">
              <FaEye className="text-blue-600 text-base" />
              {detail.views} Views
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <FaThumbsUp className="text-blue-600 text-base" />
              {detail.reactions?.likes} Likes
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <FaThumbsDown className="text-gray-400 text-base" />
              {detail.reactions?.dislikes} Dislikes
            </span>
          </div>

          <div className="text-gray-600 text-lg leading-relaxed">
            <p>{detail.body}</p>
          </div>
        </article>
      </div>
    </main>
  );
}

export default articleDetail;
