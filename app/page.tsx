"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { SearchBar } from "@/components/github/SearchBar";
import { ProfileCard } from "@/components/github/ProfileCard";
import { StatCards } from "@/components/github/StatCards";
import { TopRepos } from "@/components/github/TopRepos";
import { LanguageChart } from "@/components/github/LanguageChart";
import { StatsSkeleton } from "@/components/github/StatsSkeleton";
import { fetchGitHubProfile } from "@/lib/github";
import { GitHubUser, ProfileStats } from "@/types/github";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Github } from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{ user: GitHubUser; stats: ProfileStats } | null>(null);

  const handleSearch = async (username: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    const result = await fetchGitHubProfile(username);

    if (result) {
      setData(result);
    } else {
      setError(`Could not find GitHub user "${username}". Please check the spelling and try again.`);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col items-center gap-12">
          {/* Hero Section */}
          <div className="text-center space-y-4 max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold tracking-tight sm:text-6xl"
            >
              Visualize Your <span className="text-primary italic">GitHub</span> Impact
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Get beautiful, real-time statistics and insights for any GitHub profile.
              Discover top languages, star count, and project highlights.
            </motion.p>
          </div>

          <SearchBar onSearch={handleSearch} isLoading={isLoading} />

          {/* Results Area */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              {isLoading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <StatsSkeleton />
                </motion.div>
              )}

              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mx-auto max-w-lg"
                >
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {data && (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-12"
                >
                  <ProfileCard user={data.user} />
                  <StatCards stats={data.stats} totalRepos={data.user.public_repos} />

                  <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                      <TopRepos repos={data.stats.topRepos} />
                    </div>
                    <div>
                      <LanguageChart languages={data.stats.languages} />
                    </div>
                  </div>
                </motion.div>
              )}

              {!data && !isLoading && !error && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-muted-foreground/40"
                >
                  <Github className="h-24 w-24 mb-6" />
                  <p className="text-xl font-medium tracking-wide">Enter a username to begin</p>
                  <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6 opacity-30">
                    <p className="text-sm">Real-time data</p>
                    <p className="text-sm">Language charts</p>
                    <p className="text-sm">Star stats</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="border-t border-border/40 py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} GitStats. Built with Hub API & Next.js.</p>
      </footer>
    </div>
  );
}
