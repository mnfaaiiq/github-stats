import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function StatsSkeleton() {
    return (
        <div className="space-y-12 py-10">
            {/* Profile Skeleton */}
            <Card className="border-none bg-card/50 backdrop-blur-sm shadow-md">
                <CardContent className="p-8">
                    <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
                        <Skeleton className="h-32 w-32 rounded-full md:h-40 md:w-40" />
                        <div className="flex-1 space-y-4 text-center md:text-left">
                            <Skeleton className="mx-auto h-10 w-48 md:mx-0" />
                            <Skeleton className="mx-auto h-6 w-32 md:mx-0" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-full max-w-lg" />
                                <Skeleton className="h-4 w-full max-w-md" />
                            </div>
                            <div className="flex justify-center gap-4 md:justify-start">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Stats Cards Skeleton */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Card key={i} className="border-none bg-card/50 backdrop-blur-sm shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-8 w-8 rounded-full" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-8 w-16" />
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-12 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Skeleton className="h-8 w-48" />
                    <div className="grid gap-6 md:grid-cols-2">
                        {[...Array(4)].map((_, i) => (
                            <Card key={i} className="border-none bg-card/50 backdrop-blur-sm shadow-md">
                                <CardHeader className="space-y-2">
                                    <Skeleton className="h-6 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                </CardHeader>
                                <CardContent>
                                    <Skeleton className="h-4 w-1/2" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
                <div>
                    <Skeleton className="h-[400px] w-full rounded-xl" />
                </div>
            </div>
        </div>
    );
}
