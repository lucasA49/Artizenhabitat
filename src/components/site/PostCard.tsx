import Image from "next/image";
import Link from "next/link";
import mark from "@/app/icon.png";
import type { PostListItem } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, headingLevel = "h3" }: { post: PostListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden bg-sand">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverAlt || ""}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-ink">
            <Image src={mark} alt="" width={72} height={72} className="opacity-80" />
          </div>
        )}
      </div>
      <div className="pt-5">
        {post.publishedAt && (
          <time dateTime={new Date(post.publishedAt).toISOString()} className="eyebrow text-taupe-500">
            {formatDate(post.publishedAt)}
          </time>
        )}
        <Heading className="mt-3 text-xl leading-snug font-semibold transition-colors group-hover:text-gold-700">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && <p className="mt-3 line-clamp-2 text-ink-600">{post.excerpt}</p>}
      </div>
    </article>
  );
}
