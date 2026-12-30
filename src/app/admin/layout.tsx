import type { Metadata } from "next";
import localFont from "next/font/local";
import "./admin.css";
const mukta = localFont({
  src: [
    { path: "../../../node_modules/@fontsource/mukta/files/mukta-latin-400-normal.woff2", weight: "400" },
    { path: "../../../node_modules/@fontsource/mukta/files/mukta-latin-500-normal.woff2", weight: "500" },
    { path: "../../../node_modules/@fontsource/mukta/files/mukta-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--sans",
});
export const metadata: Metadata = { title: { default: "Admin", template: "%s | Danfe admin" }, robots: { index: false, follow: false } };
// Sets the dark or light theme before anything is painted.
const theme = `try{var t=localStorage.getItem("danfe-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className={`admin ${mukta.variable}`}><script dangerouslySetInnerHTML={{ __html: theme }} /><div className="backdrop" aria-hidden="true" />{children}</div>;
}
