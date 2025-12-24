import { Github } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Github className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">GitStats</span>
                </div>
                <div className="flex items-center gap-6">
                    <div className="hidden items-center gap-4 text-sm font-medium text-muted-foreground md:flex">
                        <a href="https://github.com/trending" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Trending</a>
                        <a href="https://github.com/explore" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Explore</a>
                    </div>
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
}
