import Link from "next/link";
import type { CSSProperties } from "react";
import { parts } from "@/data/parts";
import styles from "./PartsIndex.module.css";

/**
 * The eight parts as a card grid. Also the fully accessible, no-WebGL path to
 * every article — it renders as plain server HTML with no dependency on the 3D
 * scene.
 */
export function PartsIndex() {
  return (
    <section id="parts" className={styles.section}>
      <header className={styles.head}>
        <p className="kicker">Tám bộ phận · Từ trên xuống dưới</p>
        <h2 className={styles.title}>Giải phẫu một chiếc bàn phím custom</h2>
        <p className={styles.lead}>
          Mỗi lớp đóng một vai trò riêng trong cảm giác gõ và âm thanh. Chọn một bộ phận để bắt đầu.
        </p>
      </header>

      <ol className={styles.grid}>
        {parts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/parts/${p.slug}`}
              className={styles.card}
              style={{ "--card-accent": p.accentHex } as CSSProperties}
            >
              <span className={styles.num}>{String(p.order + 1).padStart(2, "0")}</span>
              <h3 className={styles.name}>{p.nameVi}</h3>
              <p className={styles.tag}>{p.tagline}</p>
              <span className={styles.arrow}>Tìm hiểu →</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
