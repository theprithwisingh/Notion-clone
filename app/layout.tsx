import { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Keepr — Team workspace for docs and knowledge",
  description: "Keepr is a team workspace with nested pages, a block editor, instant search and one-click sharing. A portfolio project by Prithwi Singh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
