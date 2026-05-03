const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-copy">&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
      <div className="footer-social">
        <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </footer>
  );
};

export default Footer;
