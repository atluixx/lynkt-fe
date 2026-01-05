"use client";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Dashboard() {
	return (
		// biome-ignore lint/correctness/useUniqueElementIds: anchor ids must be static
		<section id="dashboard" className="min-h-screen border-t bg-background">
			<div className="mx-auto max-w-6xl px-6 py-16">
				<h2 className="text-4xl font-semibold tracking-tight">Dashboard</h2>

				<p className="mt-2 text-muted-foreground">
					A clean workspace — like macOS, but for links.
				</p>

				<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
					<Card className="md:col-span-1 shadow-sm">
						<CardHeader>
							<CardTitle>Workspace</CardTitle>
						</CardHeader>

						<CardContent className="space-y-3">
							<Button variant="outline" className="w-full justify-start">
								Overview
							</Button>
							<Button variant="outline" className="w-full justify-start">
								Links
							</Button>
							<Button variant="outline" className="w-full justify-start">
								Campaigns
							</Button>
							<Button variant="outline" className="w-full justify-start">
								Settings
							</Button>
						</CardContent>
					</Card>

					<div className="md:col-span-3 space-y-6">
						<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
							{["Traffic", "Engagement", "Conversion"].map((t) => (
								<Card key={t}>
									<CardHeader>
										<CardTitle>{t}</CardTitle>
									</CardHeader>
									<CardContent>
										<div className="h-28 rounded-lg bg-muted" />
									</CardContent>
								</Card>
							))}
						</div>

						<Card>
							<CardHeader>
								<CardTitle>Recent Links</CardTitle>
								<CardDescription>Your latest link activity</CardDescription>
							</CardHeader>

							<CardContent>
								<div className="rounded-lg border">
									<div className="grid grid-cols-4 px-4 py-2 text-sm font-medium">
										<span>Name</span>
										<span>Status</span>
										<span>Clicks</span>
										<span>Date</span>
									</div>

									<Separator />

									{[1, 2, 3].map((i) => (
										<div key={i} className="grid grid-cols-4 px-4 py-3 text-sm">
											<span>/example-{i}</span>
											<span>Active</span>
											<span>{120 + i}</span>
											<span>Today</span>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>
		</section>
	);
}
