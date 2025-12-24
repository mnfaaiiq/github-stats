export type GitHubUser = {
    login: string;
    avatar_url: string;
    name: string;
    bio: string;
    followers: number;
    following: number;
    public_repos: number;
    created_at: string;
    blog: string;
    location: string;
    html_url: string;
};

export type Repo = {
    id: number;
    name: string;
    description: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
    html_url: string;
    updated_at: string;
};

export type ProfileStats = {
    totalStars: number;
    totalForks: number;
    languages: { name: string; count: number; color: string }[];
    topRepos: Repo[];
    accountAge: string;
};
