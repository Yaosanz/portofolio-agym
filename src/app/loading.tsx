import styles from "./loading.module.scss";

export default function Loading() {
  return (
    <div className={styles.loading} role="status" aria-label="Loading page">
      <span className={styles.eyebrow} />
      <span className={styles.title} />
      <span className={styles.copy} />
      <span className={styles.media} />
      <div className={styles.cards}><span className={styles.card} /><span className={styles.card} /><span className={styles.card} /></div>
    </div>
  );
}
