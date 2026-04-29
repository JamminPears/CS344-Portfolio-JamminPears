import ThemeToggle from "./ThemeToggle";
import { useSearch } from "./SearchContext";

function smoothScrollTo(id, e) {
  if (e && e.preventDefault) e.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    const headerHeight = 80; // Approximate topbar height
    const offset = 20; // Additional padding from top
    const targetPosition = el.getBoundingClientRect().top + window.scrollY - headerHeight - offset;
    
    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });
  }
}

export default function TopBar() {
  const { searchTerm, setSearchTerm } = useSearch();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-toggle"><ThemeToggle /></div>
        <nav className="topbar-nav">
          <a href="#about" onClick={(e) => smoothScrollTo('about', e)}>About</a>
          <a href="#classes" onClick={(e) => smoothScrollTo('classes', e)}>Classes</a>
          <a href="#projects" onClick={(e) => smoothScrollTo('projects', e)}>Projects</a>
          <a href="#contact" onClick={(e) => smoothScrollTo('contact', e)}>Contact</a>
        </nav>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search classes, projects, interests, certifications..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button className="search-clear" onClick={handleClearSearch}>✕</button>
          )}
        </div>
      </div>
    </header>
  );
}
