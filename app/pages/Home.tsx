import Analytics from "@/app/components/analytics/Analytics";
import Dashboard from "@/app/components/dashboard/Dashboard";
import Hero from "@/app/components/hero/Hero";

export default function Page() {
	return (
		<div className="scroll-smooth">
			<Hero />
			<Dashboard />
			<Analytics />
		</div>
	);
}
