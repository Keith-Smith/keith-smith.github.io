import { getPosts } from '@/lib/posts';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

export default function BlogIndex() {
    const posts = getPosts();

    return (
        <div className="min-h-screen pt-24 pb-16 px-6 sm:px-12 max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                Latest Thoughts
            </h1>

            <div className="grid gap-8 md:grid-cols-2">
                {posts.map((post) => (
                    <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 block"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <div className="flex items-center text-sm text-muted-foreground mb-4">
                                <Calendar className="w-4 h-4 mr-2" />
                                <time>{post.frontmatter.date}</time>
                            </div>

                            <h2 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                                {post.frontmatter.title}
                            </h2>

                            <p className="text-muted-foreground mb-6 line-clamp-3">
                                {post.frontmatter.description}
                            </p>

                            <div className="flex items-center text-primary font-medium text-sm">
                                Read Article <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
