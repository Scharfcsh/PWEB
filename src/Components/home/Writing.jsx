import { Link } from "react-router-dom";
import { formatDate, getAllPosts } from "../../lib/blog";
import { Icons } from "../icons";
import SectionIntro from "./SectionIntro";
import Reveal from "./Reveal";

const posts = getAllPosts().slice(0, 4);

const Writing = () => {
  if (!posts.length) return null;

  return (
    <section id="writing" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-32 sm:pb-44">
      <SectionIntro
        index="05"
        label="Writing"
        title="Notes from"
        accent="the trenches."
        description="Practical write-ups on the things I build — auth, real-time systems and shipping to production."
      />

      <ul className="border-t border-white/[0.08]">
        {posts.map((post, i) => (
          <Reveal as="li" key={post.slug} delay={i * 0.06}>
            <Link
              to={post.url}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.02] sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:px-2"
            >
              <span className="hidden font-mono text-xs text-neutral-500 sm:block">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              <span className="min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400/90">
                  {post.category}
                </span>
                <span className="mt-2 block text-xl font-medium leading-snug tracking-tight text-neutral-100 transition-colors group-hover:text-white sm:text-2xl">
                  {post.title}
                </span>
                <span className="mt-2 block font-mono text-xs text-neutral-500">
                  <time className="sm:hidden" dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)} ·{" "}
                  </time>
                  {post.readingTime} min read
                </span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-neutral-400 transition-all duration-500 group-hover:border-emerald-400 group-hover:bg-emerald-400 group-hover:text-neutral-950">
                {Icons.arrowRight}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8">
        <Link
          to="/blog"
          className="group inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
        >
          All posts
          <span className="transition-transform duration-300 group-hover:translate-x-1">{Icons.arrowRight}</span>
        </Link>
      </Reveal>
    </section>
  );
};

export default Writing;
