import { Link, useLocation } from "react-router-dom";

// Link to a home-page section: a plain #anchor on the home page (so smooth
// scrolling picks it up), a route to /#id from anywhere else.
const SectionLink = ({ id, children, ...props }) => {
  const { pathname } = useLocation();
  if (pathname === "/") {
    return (
      <a href={`#${id}`} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={`/#${id}`} {...props}>
      {children}
    </Link>
  );
};

export default SectionLink;
