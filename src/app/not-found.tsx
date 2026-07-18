import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "var(--gutter)",
      }}
    >
      <div style={{ display: "grid", gap: "var(--space-6)", maxWidth: "40ch" }}>
        <p className="kicker">404</p>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)" }}>Không tìm thấy trang</h1>
        <p style={{ color: "var(--fg-2)" }}>
          Trang bạn tìm không tồn tại. Quay lại mô hình 3D để khám phá từng bộ phận.
        </p>
        <Link
          href="/"
          style={{
            justifySelf: "center",
            padding: "12px 24px",
            border: "1px solid var(--border-strong)",
            borderRadius: "var(--radius-pill)",
            color: "var(--fg)",
          }}
        >
          Về trang chủ
        </Link>
      </div>
    </main>
  );
}
