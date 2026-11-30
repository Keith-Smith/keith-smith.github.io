import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content/blog');

export type Post = {
    slug: string;
    frontmatter: {
        title: string;
        date: string;
        description: string;
        tags?: string[];
        [key: string]: unknown;
    };
    content: string;
};

export function getPosts(): Post[] {
    if (!fs.existsSync(contentDirectory)) return [];

    const files = fs.readdirSync(contentDirectory);

    const posts = files.map((filename) => {
        const slug = filename.replace(/\.mdx?$/, '');
        const filePath = path.join(contentDirectory, filename);
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const { data, content } = matter(fileContents);

        return {
            slug,
            frontmatter: data as Post['frontmatter'],
            content,
        };
    });

    return posts.sort((a, b) => {
        if (new Date(a.frontmatter.date) > new Date(b.frontmatter.date)) return -1;
        return 1;
    });
}

export function getPostBySlug(slug: string): Post | null {
    const realSlug = slug.replace(/\.mdx?$/, '');
    const filePath = path.join(contentDirectory, `${realSlug}.mdx`);

    if (!fs.existsSync(filePath)) return null;

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug: realSlug,
        frontmatter: data as Post['frontmatter'],
        content,
    };
}
