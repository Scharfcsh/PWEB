import SiteNav from "../site/SiteNav";
import SiteFooter from "../site/SiteFooter";

// Page chrome shared by every blog page: the site's floating nav and footer.
const BlogShell = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-ink text-neutral-100">
    <div className="grain" aria-hidden="true" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(52,211,153,0.08),transparent)]"
    />
    <SiteNav />
    <main className="relative flex-1 pt-20 sm:pt-24">{children}</main>
    <SiteFooter />
  </div>
);

export default BlogShell;
