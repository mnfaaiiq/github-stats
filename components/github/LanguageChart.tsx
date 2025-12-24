"use client";

import { ProfileStats } from "@/types/github";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface LanguageChartProps {
    languages: ProfileStats["languages"];
}

export function LanguageChart({ languages }: LanguageChartProps) {
    if (languages.length === 0) return null;

    return (
        <Card className="h-full border-none shadow-lg">
            <CardHeader>
                <CardTitle className="text-xl">Top Languages</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={languages}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="count"
                                nameKey="name"
                            >
                                {languages.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                    {languages.map((lang) => (
                        <div key={lang.name} className="flex items-center gap-2">
                            <div
                                className="h-3 w-3 rounded-full"
                                style={{ backgroundColor: lang.color }}
                            />
                            <span className="text-sm font-medium">{lang.name}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
