import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "プライバシーポリシー", alternates: { canonical: "/privacy-policy" } };
export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#f4ede1", color: "#1a1712" }}>
      <header style={{ padding: "32px 56px" }}>
        <Link href="/" style={{ color: "#1a1712", textDecoration: "none", fontSize: 13, letterSpacing: "0.36em" }}>A-ONE ROAD</Link>
      </header>
      {children}
      <footer style={{ padding: "36px 56px", borderTop: "1px solid #d9cfbe", fontSize: 11, letterSpacing: "0.2em", color: "#6f6a60" }}>A-ONE ROAD CO., LTD. ｜ MAKE MATTER MATTER</footer>
    </div>
  );
}
