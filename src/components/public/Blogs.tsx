"use client";

import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { Blog } from "../../app/types/index";

interface BlogsProps {
  blogs: Blog[];
}

export const Blogs = ({ blogs }: BlogsProps) => {
  const recentBlogs = blogs.slice(0, 3);

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Latest from Our Blog</h2>
        <p className="section-subtitle">
          Insights, tutorials, and industry trends
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {recentBlogs.map((blog) => (
            <article key={blog.id} className="card group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={blog.imageUrl}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(blog.publishedAt).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {blog.readTime} min
                  </span>
                </div>
                <div className="text-sm text-primary font-semibold mb-2">
                  {blog.category}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                <div className="flex items-center gap-3">
                  {blog.authorImage && (
                    <Image
                      src={blog.authorImage}
                      alt={blog.author}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  )}
                  <span className="text-sm font-medium">{blog.author}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
