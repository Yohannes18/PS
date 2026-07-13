export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <span className="system-ok">SYSTEM_STATUS: ONLINE</span>
        <br />
        Building secure software. Engineering security tools. Continuous learning.
        <br />
        <br />
        © {new Date().getFullYear()} Yohannes Biruk
        <span className="terminal-cursor">_</span>
      </p>
    </footer>
  );
}
