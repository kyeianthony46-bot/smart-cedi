import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/page-shell";
import { ProductCard } from "@/components/product-card";
import { GROUPS, productsInGroup } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Smart Cedi" },
      {
        name: "description",
        content:
          "Smart Cedi 2026 Edition, CGPA and CWA semester trackers, weekly, daily and budget planners, workbook and sales tracker.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <PageShell>
      <header className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-xs font-semibold tracking-widest text-emerald-bright uppercase">Collection</p>
        <h1 className="mt-3 font-display text-5xl">Products</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Eight products, grouped the way a student would actually choose. The CGPA and CWA semester trackers are
          separate editions for different grading systems. Every purchase button goes to that product’s Payhip page.
        </p>
      </header>

      {GROUPS.map((group) => (
        <section key={group.id} className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="font-display text-3xl">{group.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">{group.lede}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {productsInGroup(group.id).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
