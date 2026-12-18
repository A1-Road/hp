import Link from "next/link";
export default function NotFound() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center" }}>
      <div>
        <p style={{ fontSize: 12, letterSpacing: "0.3em", color: "#6f6a60" }}>404</p>
        <h1 style={{ margin: "16px 0 0", fontFamily: "'Noto Serif JP', serif", fontWeight: 400, fontSize: 36 }}>ページが見つかりません</h1>
        <p style={{ marginTop: 12, color: "#5c5850" }}>Page not found</p>
        <p style={{ marginTop: 32 }}><Link href="/" style={{ color: "#9b7a2a" }}>A-ONE ROAD →</Link></p>
      </div>
    </div>
  );
}
