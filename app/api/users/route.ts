import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const r = await axios.get("http://localhost:3000/users/", {
			headers: {
				"x-frontend-secret": process.env.FRONTEND_SECRET,
			},
		});

		return NextResponse.json(r.data);
	} catch (err) {
		console.error(err);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
