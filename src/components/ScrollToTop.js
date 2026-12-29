import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the top on route changes (hash links handle their own target). */
const ScrollToTop = (props) => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return <>{props.children}</>;
};

export default ScrollToTop;
