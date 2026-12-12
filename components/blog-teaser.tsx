import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { getAllPosts } from "@/lib/blog-data"

export function BlogTeaser() {
  const posts = [...getAllPosts()]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  if (posts.length === 0) return null

  return (
    <section id="blog" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Blog</p>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Ideas para regalar</h2>
          <p className="mt-3 text-muted-foreground">
            Guías de tamaños, nombres para peluches y qué regalar en cada ocasión.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {post.category} ·{" "}
                {new Date(post.date).toLocaleDateString("es-CO", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <h3 className="mt-1 text-base font-semibold leading-snug text-foreground group-hover:text-primary">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Ver todo el blog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
