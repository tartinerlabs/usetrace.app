import type { Metadata } from "next";
import { BRAND, SHARE_IMAGE, TWITTER_IMAGE } from "@/lib/site";
import Guide from "./guide.mdx";

const title = "Move your journal to a new iPhone";
const description = `Bring your ${BRAND} journal to a new iPhone with iCloud sync. Learn what to do on your old iPhone, on your new iPhone, and if something looks different.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/support/new-iphone" },
  openGraph: {
    type: "website",
    siteName: BRAND,
    url: "/support/new-iphone",
    title,
    description,
    images: SHARE_IMAGE,
  },
  twitter: { title, description, images: TWITTER_IMAGE },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6 [&_img]:my-6 [&_img]:w-full [&_img]:max-w-sm [&_img]:rounded-card [&_img]:border [&_img]:border-line">
      <Guide />
    </article>
  );
}
