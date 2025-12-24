import { ProfileStats } from "@/types/github";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, GitFork, BookOpen, Calendar } from "lucide-react";

interface StatCardsProps {
    stats: ProfileStats;
    totalRepos: number;
}

export function StatCards({ stats, totalRepos }: StatCardsProps) {
    const items = [
        {
            label: "Total Repositories",
            value: totalRepos,
            icon: BookOpen,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            label: "Total Stars",
            value: stats.totalStars,
            icon: Star,
            color: "text-yellow-500",
            bg: "bg-yellow-500/10",
        },
        {
            label: "Total Forks",
            value: stats.totalForks,
            icon: GitFork,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
        },
        {
            label: "Account Age",
            value: stats.accountAge,
            icon: Calendar,
            color: "text-green-500",
            bg: "bg-green-500/10",
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
                <Card key={item.label} className="border-none bg-card/40 backdrop-blur-sm shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {item.label}
                        </CardTitle>
                        <div className={`rounded-full p-2 ${item.bg}`}>
                            <item.icon className={`h-4 w-4 ${item.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{item.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
