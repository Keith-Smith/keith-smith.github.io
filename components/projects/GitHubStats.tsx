"use client";

import { useEffect, useState } from "react";
import { Star, GitFork } from "lucide-react";
import { getRepoDetails } from "@/app/lib/github";

interface GitHubStatsProps {
    repo: string;
}

export function GitHubStats({ repo }: GitHubStatsProps) {
    const [stats, setStats] = useState<{ stars: number; forks: number } | null>(null);

    useEffect(() => {
        getRepoDetails(repo).then((data) => {
            if (data) {
                setStats({ stars: data.stars, forks: data.forks });
            }
        });
    }, [repo]);

    if (!stats) return null;

    return (
        <div className="flex gap-4 text-xs text-muted-foreground mt-2">
            <span className="flex items-center gap-1">
                <Star className="w-3 h-3" /> {stats.stars}
            </span>
            <span className="flex items-center gap-1">
                <GitFork className="w-3 h-3" /> {stats.forks}
            </span>
        </div>
    );
}
