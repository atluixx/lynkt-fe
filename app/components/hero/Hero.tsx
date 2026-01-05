"use client";

import FeatherIcon from "feather-icons-react";
import { motion } from "framer-motion";
import { useEffect, useId, useState } from "react";
import SlugInput from "./SlugInput";

function useTypewriter(text: string, speed = 35) {
	const [out, setOut] = useState("");

	useEffect(() => {
		let i = 1;
		setOut("");

		const t = setInterval(() => {
			setOut(text.slice(0, i++));
			if (i > text.length) clearInterval(t);
		}, speed);

		return () => clearInterval(t);
	}, [text, speed]);

	return out;
}

export default function Hero() {
	const tagline = useTypewriter(
		"Your all-in-one link management — organize, track, and share effortlessly.",
	);

	return (
		<section className="relative min-h-[92vh] w-full overflow-hidden flex items-center justify-center">
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute -top-40 left-1/2 h-160 w-160 -translate-x-1/2 rounded-full blur-3xl" />
				<div className="absolute bottom-0 right-0 h-112 w-md rounded-full blur-3xl" />
			</div>

			<div className="relative z-10 mx-auto max-w-7xl px-6">
				<div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-center lg:text-left"
					>
						<div className="inline-flex items-center gap-2 rounded-full border border-muted-foreground/20 bg-background/60 px-3 py-1 text-sm backdrop-blur">
							<FeatherIcon icon="star" className="h-4 w-4 text-primary" />
							<span className="text-muted-foreground">
								Meet your smarter link hub
							</span>
						</div>

						<h1 className="mt-5 text-5xl leading-tight font-semibold tracking-tight md:text-6xl">
							<span className="bg-linear-to-r from-indigo-500 via-sky-500 to-emerald-400 bg-clip-text text-transparent gradient-animate">
								Lynkt
							</span>
							<br />
							Manage every link in one place
						</h1>

						<p className="mt-5 max-w-xl mx-auto lg:mx-0 text-muted-foreground text-lg">
							{tagline}
							<span className="ml-1 opacity-70 animate-caret-blink">|</span>
						</p>

						<div className="mt-7 flex justify-center lg:justify-start">
							<SlugInput />
						</div>

						<div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
							<div className="flex items-center gap-2">
								<FeatherIcon icon="link" className="h-4 w-4" /> Custom short
								links
							</div>
							<div className="flex items-center gap-2">
								<FeatherIcon icon="bar-chart-2" className="h-4 w-4" /> Realtime
								analytics
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.1 }}
						className="relative"
					>
						<div className="relative mx-auto w-full max-w-xl">
							<div className="absolute inset-0 -z-10 rounded-3xl  blur-xl" />

							<div className="rounded-3xl border bg-background/60 backdrop-blur shadow-xl p-6 space-y-6">
								<div className="flex justify-between items-center">
									<h3 className="font-semibold">Link Performance</h3>
									<div className="text-xs text-muted-foreground">
										Last 7 days
									</div>
								</div>

								<div className="grid grid-cols-3 gap-4">
									<div>
										<p className="text-xs text-muted-foreground">Clicks</p>
										<p className="text-xl font-semibold">12,483</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">Visitors</p>
										<p className="text-xl font-semibold">7,921</p>
									</div>
									<div>
										<p className="text-xs text-muted-foreground">Conversions</p>
										<p className="text-xl font-semibold">1,043</p>
									</div>
								</div>

								<div className="h-36 w-full flex items-end gap-2">
									{[20, 40, 55, 70, 45, 80, 65].map((h, _i) => (
										<div
											// biome-ignore lint/correctness/useHookAtTopLevel: bruh
											key={useId()}
											className="flex-1 rounded-t-md bg-primary/70"
											style={{ height: `${h}%` }}
										/>
									))}
								</div>

								<div className="relative h-28 w-full">
									{/** biome-ignore lint/a11y/noSvgWithoutTitle: no need for title */}
									<svg viewBox="0 0 300 100" className="h-full w-full">
										<path
											d="M0 60 Q40 20 80 40 T160 35 T240 50 T300 30"
											className="stroke-primary"
											fill="none"
											strokeWidth="3"
											strokeLinecap="round"
										/>
									</svg>
									<div className="absolute inset-0 flex justify-between text-[10px] text-muted-foreground px-1">
										<span>Mon</span>
										<span>Tue</span>
										<span>Wed</span>
										<span>Thu</span>
										<span>Fri</span>
										<span>Sat</span>
										<span>Sun</span>
									</div>
								</div>
							</div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.3, duration: 0.5 }}
								className="absolute -bottom-6 -left-4 hidden sm:block"
							>
								<div className="flex justify-center items-center rounded-2xl gap-2 border bg-background/80 backdrop-blur px-4 py-3 shadow-md">
									<p>
										<FeatherIcon icon={"bar-chart-2"} color="#fff" />
									</p>
									<div className="flex justify-center items-center flex-col">
										<p className="font-medium">24% more clicks</p>
										<p className="text-xs text-muted-foreground">this week</p>
									</div>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.45, duration: 0.5 }}
								className="absolute -top-6 -right-4 hidden sm:block"
							>
								<div className="flex justify-center items-center gap-3 rounded-2xl border bg-background/80 backdrop-blur px-4 py-3 shadow-md">
									<p>
										<FeatherIcon icon={"link-2"} />
									</p>
									<p className="font-medium">1800+ users viewed your link</p>
								</div>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
