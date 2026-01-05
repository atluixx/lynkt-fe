"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Analytics() {
	return (
		// biome-ignore lint/correctness/useUniqueElementIds: anchor ids must be static
		<section id="analytics" className="min-h-screen border-t bg-background">
			<div className="mx-auto max-w-6xl px-6 py-16">
				<h2 className="text-4xl font-semibold tracking-tight">Analytics</h2>

				<p className="mt-2 text-muted-foreground">
					Clean. Focused. Insightful.
				</p>

				<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
					<Card>
						<CardHeader>
							<CardTitle>Engagement Over Time</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="h-72 rounded-xl bg-muted" />
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Top Links</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="h-72 rounded-xl bg-muted" />
						</CardContent>
					</Card>
				</div>
			</div>
		</section>
	);
}
