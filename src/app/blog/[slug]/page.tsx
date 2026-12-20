import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/lib/blog-posts";
import { ArrowLeft, ArrowRight, Clock, Sparkles } from "lucide-react";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `https://www.etersomos.com/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.description, url: `https://www.etersomos.com/blog/${post.slug}`, type: "article" },
  };
}

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const others = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: "Fer Cardozo" },
    publisher: { "@type": "Organization", name: "Eter Somos" },
    mainEntityOfPage: `https://www.etersomos.com/blog/${post.slug}`,
  };
  return (
    <div className="min-h-screen bg-mystic-950 text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-mystic-950/80 border-b border-mystic-700/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/blog" className="inline-flex items-center gap-2 text-foreground/60 hover:text-violet-300 text-xs font-sans transition-colors">
            <ArrowLeft className="size-3.5" /> Blog
          </Link>
          <Link href="/" className="text-violet-400 font-serif font-bold tracking-[0.2em] uppercase text-sm">Eter Somos</Link>
        </div>
      </header>

      <article className="px-4 sm:px-6 pt-16 pb-16">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-violet-400 text-xs font-sans font-semibold tracking-[0.3em] uppercase mb-4">
            <Sparkles className="size-3.5" /> {post.kicker}
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-semibold leading-tight mb-4">{post.title}</h1>
          <div className="flex items-center gap-3 text-xs font-sans text-foreground/40 mb-10">
            <span>Fer Cardozo</span><span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="size-3" /> {post.readMin} min</span><span>·</span>
            <time dateTime={post.date}>{new Date(post.date + "T12:00:00").toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })}</time>
          </div>

          <div className="space-y-10">
            {post.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-violet-200 mb-3">{s.h}</h2>
                {s.p.map((par, i) => (
                  <p key={i} className="text-foreground/70 font-sans text-base leading-relaxed mb-3">{par}</p>
                ))}
                {s.list && (
                  <ul className="space-y-2 mt-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex items-start gap-2 text-foreground/70 font-sans text-base leading-relaxed">
                        <span className="text-violet-400 mt-1">•</span><span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-14 rounded-2xl border border-violet-500/20 bg-mystic-900/40 p-6">
            <h2 className="font-serif font-semibold text-lg text-violet-200 mb-4">Preguntas frecuentes</h2>
            <div className="space-y-4">
              {post.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-sans font-semibold text-sm text-foreground mb-1">{f.q}</h3>
                  <p className="text-foreground/60 font-sans text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-12 rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 to-mystic-900/40 p-8 text-center">
            <h2 className="font-serif font-semibold text-xl mb-2">Seguí tu camino</h2>
            <p className="text-foreground/60 font-sans text-sm mb-5">Lecturas personalizadas en audio y formación en Registros Akáshicos con acompañamiento 1:1.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/lecturas" className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-sans font-semibold px-6 py-3 transition-colors">Pedí tu Lectura <ArrowRight className="size-4" /></Link>
              <Link href="/cursos" className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 text-violet-300 hover:bg-violet-400/10 text-sm font-sans font-semibold px-6 py-3 transition-colors">Ver Cursos</Link>
            </div>
          </div>

          <section className="mt-12">
            <h2 className="font-serif font-semibold text-lg mb-4">Seguí leyendo</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {others.map((o) => (
                <Link key={o.slug} href={`/blog/${o.slug}`} className="rounded-xl border border-mystic-700/30 bg-mystic-900/40 p-5 hover:border-violet-500/40 transition-colors">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-violet-300">{o.kicker}</span>
                  <h3 className="font-serif font-semibold text-base mt-2 leading-snug">{o.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
