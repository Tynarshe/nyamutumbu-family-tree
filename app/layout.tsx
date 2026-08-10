import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "The Nyamutumbu Family Tree";
const description =
  "Explore five generations of the Nyamutumbu family, organised by branch, generation and relationship.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "nyamutumbufamilytree.netlify.app";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const siteUrl = `${protocol}://${host}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: siteUrl,
      images: [
        {
          url: `${siteUrl}/og.png`,
          width: 1536,
          height: 1024,
          alt: "The Nyamutumbu Family — One family. Five generations.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
