import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Lynkt — Link Management, Tracking & Organization",
	description:
		"Manage links, organize resources, and track engagement with Lynkt. The all-in-one link management solution for teams, creators, and businesses.",
	icons: {
		icon: "/icon.png",
	},
	openGraph: {
		title: "Lynkt — Link Management, Tracking & Organization",
		description:
			"Manage links, organize resources, and track engagement with Lynkt. The all-in-one link management solution for teams, creators, and businesses.",
		url: "https://lynkt.vercel.app/",
		siteName: "Lynkt",
		images: [
			{
				url: "/lynkt_logo.png",
				width: 1200,
				height: 630,
				alt: "Lynkt — Link Management Platform",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Lynkt — Link Management, Tracking & Organization",
		description:
			"Manage links, organize resources, and track engagement with Lynkt. The all-in-one link management solution for teams, creators, and businesses.",
		images: ["/lynkt_logo.png"],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}
