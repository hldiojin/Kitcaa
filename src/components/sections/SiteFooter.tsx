import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.brand}>Kitca</span>
        <p className={styles.note}>
          Dự án giáo dục phi lợi nhuận cho người mới chơi bàn phím cơ custom. Mọi thuật ngữ giữ nguyên
          theo thói quen của cộng đồng.
        </p>
        <span className={styles.meta}>Dựng bằng Next.js · react-three-fiber · GSAP</span>
      </div>
    </footer>
  );
}
