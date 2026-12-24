import type { GetServerSideProps } from "next";
import Link from "next/link";
import BlogDirectory from "@/components/BlogDirectory";
import BookAppointmentSection from "@/components/BookAppointmentSection";
import FAQSection from "@/components/FAQSection";
import SitePage from "@/components/SitePage";
import { getBlogsData, type BlogListData } from "@/lib/blogsApi";
import { getAuditDescription } from "@/lib/seoAuditOverrides";

type Props = { data: BlogListData; initialCategory: string };

export default function BlogPage({ data, initialCategory }: Props) {
  return (
    <SitePage
      title={
        data.pageSeo?.metaTitle ||
        "Dental Blog | Expert Oral Health Tips & Treatments | Elite Dental Studio"
      }
      description={getAuditDescription(
        "/blog",
        data.pageSeo?.metaDescription ||
          "Stay updated with the latest dental care tips and treatments from Elite Dental Studio, the best dental clinic in Calicut and Kochi.",
      )}
    >
      <BlogDirectory posts={data.items} initialCategory={initialCategory} />
      {initialCategory === "All" && data.items.length > 0 && (
        <details className="mx-auto mb-10 max-w-7xl px-5 sm:px-8 lg:px-12">
          <summary className="cursor-pointer font-semibold">Browse all articles</summary>
          <ul className="mt-4 space-y-2">
            {data.items.map((post) => (
              <li key={post.slug}>
                <Link href={`/${post.slug}`} prefetch={false} className="underline">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
      <FAQSection />
      <BookAppointmentSection />
    </SitePage>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ query, res }) => {
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  const data = await getBlogsData();
  const requestedCategory = typeof query.category === "string" ? query.category : "All";
  const initialCategory = data.items.some((post) =>
    post.categories.some((category) => category.slug === requestedCategory),
  )
    ? requestedCategory
    : "All";
  return { props: { data, initialCategory } };
};
