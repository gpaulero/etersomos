import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog de Registros Akáshicos",
  description: "Guías claras y cercanas sobre Registros Akáshicos, lecturas akáshicas y formación espiritual, por Fer Cardozo.",
  alternates: { canonical: "https://www.etersomos.com/blog" },
};

export default function BlogIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog Eter Somos",
    url: "https://www.etersomos.com/blog",
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      url: `https://www.etersomos.com/blog/${p.slug}`,
      author: { "@type": "Person", name: "Fer Cardozo" },
    })),
  };
  return (
    <div className="min-h-screen bg-mystic-950 text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-mystic-950/80 border-b border-mystic-700/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/" className="text-violet-400 font-serif font-bold tracking-[0.2em] uppercase text-sm">Eter Somos</Link>
          <nav className="flex items-center gap-4 text-xs font-sans text-foreground/60">
            <Link href="/lecturas" className="hover:text-violet-300 transition-colors">Lecturas</Link>
            <Link href="/cursos" className="hover:text-violet-300 transition-colors">Cursos</Link>
            <Link href="/recursos" className="hover:text-violet-300 transition-colors">Recursos</Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 sm:px-6 pt-20 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.16),transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-violet-400 text-xs font-sans font-semibold tracking-[0.3em] uppercase mb-4">
            <Sparkles className="size-3.5" /> Blog
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold leading-tight mb-4">
            Registros Akáshicos, explicados con claridad
          </h1>
          <p className="text-foreground/60 font-sans text-base sm:text-lg leading-relaxed">
            Guías cercanas y sin humo para entender el Campo Akáshico, elegir tu primera lectura y sostener tu proceso espiritual.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {blogPosts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-2xl border border-violet-500/20 bg-mystic-900/40 p-6 hover:border-violet-500/45 hover:bg-mystic-900/60 transition-all">
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-violet-300 mb-3">{p.kicker}</span>
              <h2 className="font-serif font-semibold text-lg leading-snug mb-3 group-hover:text-violet-200 transition-colors">{p.title}</h2>
              <p className="text-foreground/60 font-sans text-sm leading-relaxed flex-1">{p.description}</p>
              <div className="mt-5 flex items-center justify-between text-xs font-sans text-foreground/40">
                <span>{p.readMin} min de lectura</span>
                <span className="inline-flex items-center gap-1 text-violet-300 group-hover:gap-2 transition-all">Leer <ArrowRight className="size-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mt-12 rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 to-mystic-900/40 p-8 text-center">
          <BookOpen className="size-8 text-violet-300 mx-auto mb-3" />
          <h2 className="font-serif font-semibold text-xl mb-2">¿Lista para tu propia lectura?</h2>
          <p className="text-foreground/60 font-sans text-sm mb-5 max-w-xl mx-auto">Dos preguntas, un audio personalizado y tu Aula Virtual para escucharlo cuando quieras.</p>
          <Link href="/lecturas" className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-sans font-semibold px-6 py-3 transition-colors">
            Pedí tu Lectura <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
