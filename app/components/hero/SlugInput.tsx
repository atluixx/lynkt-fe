"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\- ]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function SlugInput() {
  const [raw, setRaw] = useState("");
  const [slug, setSlug] = useState("");
  const [status, setStatus] = useState<
    "idle" | "checking" | "available" | "taken" | "invalid"
  >("idle");

  useEffect(() => {
    const s = slugify(raw);
    setSlug(s);

    if (!s || s.length < 3) {
      setStatus("invalid");
      return;
    }

    setStatus("checking");

    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/slug?slug=${encodeURIComponent(s)}`);
        const data = await res.json();
        setStatus(data.available ? "available" : "taken");
      } catch {
        setStatus("invalid");
      }
    }, 400);

    return () => clearTimeout(t);
  }, [raw]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status !== "available") return;
    console.log("Slug chosen:", slug);
  }

  return (
    <>
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>

      <form onSubmit={handleSubmit} className="mt-6 w-full max-w-lg">
        <div className="flex items-center rounded-2xl border bg-[hsl(0,0%,8%)] shadow-lg pl-4 pr-2 py-2 gap-3">
          <div className="flex items-center flex-1 min-w-0">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              lynkt.vercel.app/
            </span>

            <Input
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              placeholder="slug"
              style={{ backgroundColor: "transparent" }}
              className="
                bg-transparent
                border-0 shadow-none
                px-0 py-3 text-base
                focus-visible:ring-0 focus-visible:ring-offset-0
                placeholder:text-muted-foreground
                flex-1
				font-medium
              "
            />
          </div>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span
                  className={`
                    h-4 w-4 rounded-full shadow-lg
                    ${
                      status === "available" &&
                      "bg-[conic-gradient(at_top_left,#4ade80,#22c55e,#065f46)] animate-[spin_5s_linear_infinite]"
                    }
                    ${
                      status === "taken" &&
                      "bg-[conic-gradient(at_top_left,#fb7185,#ef4444,#7f1d1d)] animate-[spin_5s_linear_infinite]"
                    }
                    ${
                      status === "checking" &&
                      "bg-[conic-gradient(at_top_left,#fde047,#facc15,#854d0e)] animate-[spin_2.5s_linear_infinite]"
                    }
                    ${
                      (status === "invalid" || status === "idle") &&
                      "bg-[conic-gradient(at_top_left,#71717a,#3f3f46,#18181b)]"
                    }
                  `}
                />
              </TooltipTrigger>

              <TooltipContent side="top" className="text-sm">
                {status === "available" && "Available"}
                {status === "taken" && "Already taken"}
                {status === "checking" && "Checking…"}
                {(status === "invalid" || status === "idle") &&
                  "Enter at least 3 characters"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button
            type="submit"
            disabled={status !== "available"}
            className="rounded-xl h-11 px-5 text-sm font-medium"
          >
            Create
          </Button>
        </div>
      </form>
    </>
  );
}
