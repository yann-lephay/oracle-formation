export const dynamic = "force-static";
import { redirect } from "next/navigation";
import { solutions } from "@/lib/data/solutions";

// Map (not a plain object) so slugs like "constructor" never resolve to prototype members.
const links = new Map(
  solutions.map((s) => [s.slug, s.affiliateUrl || s.website])
);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const url = links.get(slug);

  if (!url) {
    redirect("/");
  }

  redirect(url);
}
