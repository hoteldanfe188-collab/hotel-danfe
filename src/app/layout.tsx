import type { Metadata } from "next";
import localFont from "next/font/local";
import { loaderScript } from "@/components/Loader";
import { photosOf } from "@/lib/hotel";
import { siteUrl } from "@/lib/seo";

const display = localFont({
  src: [
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--display", adjustFontFallback: "Times New Roman",
});
const sans = localFont({ src: "../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2", weight: "100 900", variable: "--sans" });

export async function generateMetadata(): Promise<Metadata> {
  const icon = (await photosOf("brand:favicon")).at(-1);
  return { metadataBase: new URL(siteUrl()), title: "Hotel Danfe", icons: { icon: `/site-icon?v=${icon?.id ?? 0}`, apple: `/site-icon?v=${icon?.id ?? 0}` } };
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: loaderScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
