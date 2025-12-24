import { GitHubUser, Repo, ProfileStats } from "@/types/github";
import { formatDistanceToNow } from "date-fns";

const GITHUB_API_URL = "https://api.github.com";

// Language colors mapping (simplified)
const LANGUAGE_COLORS: Record<string, string> = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Python: "#3572A5",
    Java: "#b07219",
    Go: "#00ADD8",
    Rust: "#dea584",
    PHP: "#4F5D95",
    Ruby: "#701516",
    Swift: "#F05138",
    Kotlin: "#A97BFF",
    C: "#555555",
    "C++": "#f34b7d",
    "C#": "#178600",
};

export async function fetchGitHubProfile(username: string): Promise<{ user: GitHubUser; stats: ProfileStats } | null> {
    try {
        const [userRes, reposRes] = await Promise.all([
            fetch(`${GITHUB_API_URL}/users/${username}`),
            fetch(`${GITHUB_API_URL}/users/${username}/repos?per_page=100&sort=updated`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
            return null;
        }

        const user: GitHubUser = await userRes.json();
        const repos: Repo[] = await reposRes.json();

        const stats = computeStats(user, repos);

        return { user, stats };
    } catch (error) {
        console.error("Error fetching GitHub data:", error);
        return null;
    }
}

function computeStats(user: GitHubUser, repos: Repo[]): ProfileStats {
    let totalStars = 0;
    let totalForks = 0;
    const languagesMap: Record<string, number> = {};

    repos.forEach((repo) => {
        totalStars += repo.stargazers_count;
        totalForks += repo.forks_count;
        if (repo.language) {
            languagesMap[repo.language] = (languagesMap[repo.language] || 0) + 1;
        }
    });

    const languages = Object.entries(languagesMap)
        .map(([name, count]) => ({
            name,
            count,
            color: LANGUAGE_COLORS[name] || "#cccccc",
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    const topRepos = [...repos]
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 4);

    const accountAge = formatDistanceToNow(new Date(user.created_at));

    return {
        totalStars,
        totalForks,
        languages,
        topRepos,
        accountAge,
    };
}
