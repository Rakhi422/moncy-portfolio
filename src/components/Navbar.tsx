const navigation = [
  { label: "About", href: "#about" },
  { label: "Graphics", href: "#graphics" },
  { label: "Photography", href: "#photography" },
  { label: "Video", href: "#video" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <header className="site-header">
      <a className="site-logo" href="#home" aria-label="Abhishek Kumar home">
        <span className="site-logo-mark">A</span>
        <span>
          ABHISHEK KUMAR
          <small>VISUALS &amp; MOTION</small>
        </span>
      </a>
      <nav aria-label="Main navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-contact" href="#contact">
        Start a conversation <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
};

export default Navbar;
