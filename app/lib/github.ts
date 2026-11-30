interface RepoDetails {
    stars: number;
    forks: number;
    description: string;
    language: string;
}

export async function getRepoDetails(repo: string): Promise<RepoDetails | null> {
    try {
        const res = await fetch(`https://api.github.com/repos/${repo}`, {
            next: { revalidate: 3600 }, // Cache for 1 hour
        });

        if (!res.ok) {
            console.warn(`Failed to fetch GitHub data for ${repo}: ${res.statusText}`);
            return null;
        }

        const data = await res.json();
        return {
            stars: data.stargazers_count,
            forks: data.forks_count,
            description: data.description,
            language: data.language,
        };
    } catch (error) {
        console.error("GitHub API Error:", error);
        return null;
    }
}
