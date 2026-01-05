"use client";

import FeatherIcon from "feather-icons-react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";

export default function App() {
	const [hydrated, setHydrated] = useState(false);
	const [dots, setDots] = useState(1);

	useEffect(() => {
		setTimeout(() => setHydrated(true), 500);
	}, []);

	useEffect(() => {
		if (hydrated) return;

		const interval = setInterval(() => {
			setDots((d) => (d % 3) + 1);
		}, 250);

		return () => clearInterval(interval);
	}, [hydrated]);

	if (!hydrated) {
		return (
			<div className="flex flex-col justify-center items-center bg-background h-screen w-screen gap-2">
				<FeatherIcon icon="loader" className="animate-spin" />
				<span>Loading{".".repeat(dots)}</span>
			</div>
		);
	}

	return (
		<BrowserRouter>
			<Header />

			<BackgroundOrbs />

			<Routes>
				<Route path="/" element={<Home />} />
			</Routes>
		</BrowserRouter>
	);
}

const BackgroundOrbs = () => {
	// mouse-reactive motion values
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	useEffect(() => {
		const move = (e: MouseEvent) => {
			const offsetX = (e.clientX / window.innerWidth - 0.5) * 40;
			const offsetY = (e.clientY / window.innerHeight - 0.5) * 40;

			x.set(offsetX);
			y.set(offsetY);
		};

		window.addEventListener("mousemove", move);
		return () => window.removeEventListener("mousemove", move);
	}, [x, y]);

	// soften movement per-orb
	const orb1X = useTransform(x, (v) => v * 0.7);
	const orb1Y = useTransform(y, (v) => v * 0.7);

	const orb2X = useTransform(x, (v) => v * -0.6);
	const orb2Y = useTransform(y, (v) => v * -0.6);

	const orb3X = useTransform(x, (v) => v * 0.4);
	const orb3Y = useTransform(y, (v) => v * 0.4);

	return (
		<div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
			{/* GLOBAL DOTTED BACKGROUND */}
			<div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,rgba(0,0,0,0.4)_1px,transparent_1px)] bg-size-[22px_22px]" />

			{/* ORB 1 */}
			<motion.div
				style={{ x: orb1X, y: orb1Y }}
				className="absolute -top-20 -left-15 h-70 w-70 rounded-full blur-3xl bg-linear-to-br from-zinc-200 to-white dark:from-zinc-800 dark:to-zinc-900 opacity-60"
				animate={{ y: [0, 40, 0] }}
				transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
			/>

			{/* ORB 2 */}
			<motion.div
				style={{ x: orb2X, y: orb2Y }}
				className="absolute -bottom-30 -right-20 h-85 w-85 rounded-full blur-3xl bg-linear-to-tr from-zinc-100 to-white dark:from-zinc-900 dark:to-zinc-800 opacity-50"
				animate={{ y: [0, -35, 0] }}
				transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
			/>

			{/* ORB 3 */}
			<motion.div
				style={{ x: orb3X, y: orb3Y }}
				className="absolute top-1/2 left-1/2 h-65 w-65 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl bg-linear-to-tr from-zinc-200 to-zinc-50 dark:from-zinc-800 dark:to-zinc-900 opacity-40"
				animate={{ x: [-20, 20, -20] }}
				transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
			/>
		</div>
	);
};
