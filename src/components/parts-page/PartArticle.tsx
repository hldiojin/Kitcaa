import Link from "next/link";
import type { CSSProperties } from "react";
import type { Part } from "@/data/parts";
import styles from "./PartArticle.module.css";

interface Props {
  part: Part;
  prev: Part | null;
  next: Part | null;
}

export function PartArticle({ part, prev, next }: Props) {
  return (
    <article className={styles.article} style={{ "--accent": part.accentHex } as CSSProperties}>
      <div className={styles.inner}>
        <nav className={styles.topnav}>
          <Link href="/#parts" className={styles.back}>
            ← Quay lại mô hình 3D
          </Link>
        </nav>

        <header className={styles.header}>
          <span className={styles.bignum} aria-hidden>
            {String(part.order + 1).padStart(2, "0")}
          </span>
          <p className={styles.enName}>{part.nameEn}</p>
          <h1 className={styles.title}>{part.nameVi}</h1>
          <p className={styles.tagline}>{part.tagline}</p>
        </header>

        <section className={styles.block}>
          <h2 className={styles.h2}>Vai trò</h2>
          <p className={styles.para}>{part.role}</p>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h2}>Chất liệu &amp; cấu tạo</h2>
          <dl className={styles.deflist}>
            {part.materials.map((m) => (
              <div key={m.name} className={styles.defrow}>
                <dt className={styles.dt}>{m.name}</dt>
                <dd className={styles.dd}>{m.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.block}>
          <h2 className={styles.h2}>Các loại thường gặp</h2>
          <dl className={styles.deflist}>
            {part.commonTypes.map((t) => (
              <div key={t.name} className={styles.defrow}>
                <dt className={styles.dt}>{t.name}</dt>
                <dd className={styles.dd}>{t.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={styles.twocol}>
          <section className={styles.block}>
            <h2 className={styles.h2}>Người mới cần biết</h2>
            <ul className={styles.bullets}>
              {part.newbieNotes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>Mẹo mua đồ</h2>
            <ul className={styles.bullets}>
              {part.buyingTips.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </section>
        </div>

        <nav className={styles.pager}>
          {prev ? (
            <Link href={`/parts/${prev.slug}`} className={styles.pagerLink}>
              <span className={styles.pagerDir}>← Lớp trên</span>
              <span className={styles.pagerName}>{prev.nameVi}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/parts/${next.slug}`} className={`${styles.pagerLink} ${styles.pagerRight}`}>
              <span className={styles.pagerDir}>Lớp dưới →</span>
              <span className={styles.pagerName}>{next.nameVi}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
