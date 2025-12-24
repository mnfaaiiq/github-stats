import { GitHubUser } from "@/types/github";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin, Link as LinkIcon, Users } from "lucide-react";

interface ProfileCardProps {
    user: GitHubUser;
}

export function ProfileCard({ user }: ProfileCardProps) {
    return (
        <Card className="overflow-hidden border-none bg-gradient-to-br from-primary/5 via-transparent to-primary/5 shadow-lg">
            <CardContent className="p-8">
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
                    <div className="relative">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-primary/20 blur opacity-25" />
                        <Avatar className="h-32 w-32 border-4 border-background shadow-2xl md:h-40 md:w-40">
                            <AvatarImage src={user.avatar_url} alt={user.name} />
                            <AvatarFallback className="text-2xl">{user.login?.[0]?.toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <div className="flex flex-col items-center gap-2 md:items-start">
                            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                                {user.name || user.login}
                            </h1>
                            <a
                                href={user.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-lg font-medium text-primary hover:underline transition-all"
                            >
                                @{user.login}
                            </a>
                        </div>

                        {user.bio && (
                            <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">
                                {user.bio}
                            </p>
                        )}

                        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground md:justify-start">
                            {user.location && (
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="h-4 w-4" />
                                    {user.location}
                                </div>
                            )}
                            {user.blog && (
                                <div className="flex items-center gap-1.5">
                                    <LinkIcon className="h-4 w-4" />
                                    <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                        {user.blog.replace(/^https?:\/\//, '')}
                                    </a>
                                </div>
                            )}
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    <span className="font-semibold text-foreground">{user.followers}</span>
                                    <span>followers</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-semibold text-foreground">{user.following}</span>
                                    <span>following</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
