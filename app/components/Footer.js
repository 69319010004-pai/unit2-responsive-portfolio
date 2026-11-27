import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.title}>สมชาย ใจดี</p>
      <address className={styles.info}>
        นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ
        <br />
        อีเมล: <a href="mailto:student@example.com">student@example.com</a>
      </address>
      <p className={styles.info}>© 2569 สงวนลิขสิทธิ์</p>
    </footer>
  );
}