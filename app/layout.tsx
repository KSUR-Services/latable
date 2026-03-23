import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Table — Beautiful restaurant websites, in minutes",
  description:
    "Give your restaurant a stunning, professional website — in minutes, for one price. Menu display, photo gallery, reservation form, and more. Just $49.",
  openGraph: {
    title: "La Table — Beautiful restaurant websites, in minutes",
    description:
      "Give your restaurant a stunning, professional website — in minutes, for one price. Just $49.",
    type: "website",
    url: "https://latable.nanocorp.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          src="https://phospho-nanocorp-prod--nanocorp-api-fastapi-app.modal.run/beacon/snippet.js?s=latable"
          defer
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
