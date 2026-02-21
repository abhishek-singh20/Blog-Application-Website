import { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Blog } from '@/lib/supabase';
import { Calendar, User, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog - Latest Articles and Stories',
  description:
    'Discover the latest articles, stories, and insights from our blog. Stay updated with fresh content on various topics.',
  openGraph: {
    title: 'Blog - Latest Articles and Stories',
    description:
      'Discover the latest articles, stories, and insights from our blog.',
    type: 'website',
  },
};

export const revalidate = 0;

async function getBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }

  return data || [];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default async function Home() {
  const blogs = await getBlogs();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Blog</h1>
              <p className="text-slate-600 mt-1">
                Discover amazing stories and articles
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/create"
                className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Create Blog
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-900 rounded-lg hover:bg-slate-200 transition-colors"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {blogs.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-slate-900 mb-2">
              No blogs yet
            </h2>
            <p className="text-slate-600 mb-6">
              Be the first to create a blog post!
            </p>
            <Link
              href="/create"
              className="inline-flex items-center px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Create Your First Blog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 hover:text-slate-700 transition-colors">
                    {blog.title}
                  </h2>
                  <p className="text-slate-600 mb-4 line-clamp-3 flex-1">
                    {blog.preview}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(blog.created_at)}</span>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center justify-center w-full px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
                  >
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-slate-600">
            © 2026 Blog App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
