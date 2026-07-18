import styles from "./Hero.module.css";

/**
 * The opening overlay of the pinned experience — monumental display type layered
 * over the assembled 3D keyboard. Animated out by the ExplodeChapter timeline
 * (class hook `od-hero`).
 */
export function Hero() {
  return (
    <div className={`${styles.hero} od-hero`}>
      <p className={`kicker ${styles.kicker}`}>Kitca · Nhập môn bàn phím cơ custom</p>
      <h1 className={styles.title}>
        Bên trong một
        <br />
        <span className={styles.accent}>bàn phím cơ</span> custom
      </h1>
      <p className={styles.sub}>
        Cuộn xuống — chiếc bàn phím sẽ tách ra từng lớp. Chạm vào bất kỳ bộ phận nào để bắt đầu tìm hiểu.
      </p>
      <div className={styles.cue} aria-hidden>
        <span>Cuộn xuống</span>
        <span className={styles.cueLine} />
      </div>
    </div>
  );
}
