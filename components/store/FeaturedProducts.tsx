import { getProducts } from "@/lib/queries";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const products = await getProducts();

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h2 className="font-heading font-black text-3xl md:text-4xl text-spice-900 uppercase text-center">
          Shop All Products
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
