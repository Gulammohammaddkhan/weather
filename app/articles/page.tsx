import Card from "@/Components/Card";

async function page() {
  const articlesResponse = await fetch(`https://dummyjson.com/posts`, {
    next: { revalidate: 60 },
  });
  const articles = await articlesResponse.json();

  console.log("articles=", articles);

  return (
    <main className="min-h-screen bg-gray-200 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-700">Articles</h1>
          <p className="text-gray-600 mt-1 text-sm">
            Explore interesting stories, guides, and articles.
          </p>
        </div>
        <Card articles={articles} />
      </div>
    </main>
  );
}

export default page;
