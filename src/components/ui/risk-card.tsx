"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function RiskCard({
    title,
    value,
    highlight,
}: {
    title: string;
    value: string;
    highlight?: boolean;
}) {
    return (
        <Card
            className={`transition-transform hover:scale-105 ${highlight ? "border-emerald-400" : ""
                }`}
        >
            <CardHeader>
                <CardTitle className="text-lg">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-2xl font-bold">{value}</p>
            </CardContent>
        </Card>
    );
}
