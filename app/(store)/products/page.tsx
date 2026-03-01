import { getProducts } from "@/lib/queries";
import ProductsClient from "@/components/store/ProductsClient";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-spice-900 text-cream py-12 px-4 md:px-8 text-center">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-haldi-400 mb-2">
          The Full Collection
        </p>
        <h1 className="font-heading font-black text-4xl md:text-5xl uppercase">
          Our Products
        </h1>
        <p className="text-sm text-cream/60 mt-3 max-w-md mx-auto">
          Every product rooted in Ayurveda. Grown in India, crafted for you.
        </p>
      </div>

      <ProductsClient products={products} />
    </div>
  );
}
