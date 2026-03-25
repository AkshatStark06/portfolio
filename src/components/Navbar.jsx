import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Akshat</h2>
      <div className="links">
        <a href="#hero">Home</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;