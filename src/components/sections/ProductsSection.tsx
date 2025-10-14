"use client";

import ScrollFloat from "@/components/ScrollFloat";
import Masonry from "@/components/Masonry";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { sampleProducts } from "@/data/products.sample";

export default function ProductsSection() {
  const { addItem } = useCart();

  const handleAddToCart = (id: string) => {
    const product = sampleProducts.find((p) => p.id === id);
    if (product) {
      addItem(product);
    }
  };

  const items = [
    {
      id: "1",
      img: "https://picsum.photos/id/1015/600/900?grayscale",
      url: "https://example.com/one",
      height: 400,
    },
    {
      id: "2",
      img: "https://picsum.photos/id/1011/600/750?grayscale",
      url: "https://example.com/two",
      height: 250,
    },
    {
      id: "3",
      img: "https://picsum.photos/id/1020/600/800?grayscale",
      url: "https://example.com/three",
      height: 600,
    },
    // ... more items
  ];

  return (
    <section id="produk" className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-[#8D6E63] mb-10">
        Produk Unggulan
      </h2>
      {/* Tombol sized 48px+ height for touch (mobile-friendly). */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sampleProducts.map((product, idx) => (
          <ScrollFloat
            key={product.id}
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top bottom-=20%"
            scrollEnd="bottom top+=20%"
            stagger={0.04}
          >
            <ProductCard product={product} onAddToCart={handleAddToCart} />
          </ScrollFloat>
        ))}
      </div>
      {/* Galeri Masonry */}
      <div
        className="mt-16 rounded-3xl p-8"
        style={{
          background: "#181225",
        }}
      >
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Galeri Kue Mak Gw
        </h3>
        <Masonry
          items={items}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={0.95}
          blurToFocus={true}
          colorShiftOnHover={false}
        />
      </div>
      <style jsx global>{`
        .masonry-card {
          background: #20163a;
          border-radius: 1.5rem;
          margin: 0 0 24px 0;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
          overflow: hidden;
          transition: box-shadow 0.3s;
        }
        .masonry-card img {
          border-radius: 1.5rem;
        }
        .masonry-card:hover {
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
        }
        .columns-1,
        .columns-2,
        .columns-3 {
          column-gap: 24px;
        }
      `}</style>
    </section>
  );
}
