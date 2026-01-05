import axios from "axios";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return Response.json({ error: "slug is required" }, { status: 400 });
    }

    const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/slug/check/${encodeURIComponent(
      slug
    )}/`;

    const FRONTEND_SECRET = process.env.FRONTEND_SECRET;

    if (!FRONTEND_SECRET) {
      return Response.json(
        { error: "FRONTEND_SECRET not configured" },
        { status: 500 }
      );
    }

    const res = await axios.get(backendUrl, {
      headers: {
        "x-frontend-secret": FRONTEND_SECRET,
      },
      withCredentials: true,
    });

    return Response.json(
      {
        available: Boolean(res.data?.available),
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Slug check failed:", err?.message);

    return Response.json(
      { error: "Backend request failed" },
      { status: err?.response?.status ?? 500 }
    );
  }
}
