import { Repo } from "@/types/github";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TopReposProps {
    repos: Repo[];
}

export function TopRepos({ repos }: TopReposProps) {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Top Repositories</h2>
            <div className="grid gap-6 md:grid-cols-2">
                {repos.map((repo) => (
                    <Card key={repo.id} className="group flex flex-col border-none bg-card/50 backdrop-blur-sm shadow-md transition-all hover:shadow-xl hover:-translate-y-1">
                        <CardHeader className="flex-1 pb-4">
                            <div className="flex items-start justify-between gap-2">
                                <CardTitle className="line-clamp-1 text-lg group-hover:text-primary transition-colors">
                                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                        {repo.name}
                                        <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </CardTitle>
                            </div>
                            <CardDescription className="line-clamp-2 mt-2 min-h-[40px]">
                                {repo.description || "No description provided."}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                {repo.language && (
                                    <div className="flex items-center gap-1.5">
                                        <div className="h-3 w-3 rounded-full bg-primary" />
                                        {repo.language}
                                    </div>
                                )}
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4" />
                                    {repo.stargazers_count}
                                </div>
                                <div className="flex items-center gap-1">
                                    <GitFork className="h-4 w-4" />
                                    {repo.forks_count}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
