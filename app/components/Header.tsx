import Image from "next/image";
import type { JSX } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Header(): JSX.Element {
	const goto = useNavigate();

	return (
		<nav className="flex items-center justify-between w-full mb-12 px-8 pt-6 bg-transparent">
			<button
				type="button"
				onClick={() => goto("/")}
				className="hover:cursor-pointer"
			>
				<Image
					src="/lynkt_logo_inverted_nobg.png"
					alt="Lynkt Logo"
					width={75}
					height={75}
					loading="eager"
				/>
			</button>

			<div className="flex gap-3">
				<Button
					className="flex items-center gap-2"
					onClick={() => goto("/login")}
				>
					Login
				</Button>

				<Button
					variant="outline"
					className="flex items-center gap-2"
					onClick={() => goto("/register")}
				>
					Start for Free
				</Button>
			</div>
		</nav>
	);
}
