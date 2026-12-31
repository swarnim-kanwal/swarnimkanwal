import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl } from "@/content/site";

/**
 * The previous site had a page per section. These stubs keep those old links
 * working by forwarding each one to the matching part of the homepage.
 */
const forwards: Record<string, string> = {
  about: "about",
  contact: "contact",
  experience: "experience",
  projects: "work",
  skills: "about",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(forwards).map((section) => ({ section }));
}

export const metadata: Metadata = {
  title: "Swarnim Kanwal",
  robots: { index: false },
};

export default async function Forward({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const hash = forwards[section];
  return (
    <main className="lost">
      <meta httpEquiv="refresh" content={`0;url=${siteUrl}/#${hash}`} />
      <h1>This page has moved.</h1>
      <p>Everything now lives on one page.</p>
      <Link href={`/#${hash}`} className="btn btn-solid">
        Continue
      </Link>
    </main>
  );
}
