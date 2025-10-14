import Image from 'next/image';
import { formatIDR } from '@/utils/formatCurrency';
import { Product } from '@/data/products.sample';

interface ProductCardProps {
  product: Product;
  onAddToCart: (id: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { id, title, price, imageUrl, tags, inStock, description } = product;

  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      <div className="relative w-full aspect-square">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-card-foreground line-clamp-1" title={title}>
          {title}
        </h3>
        {description && (
          <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
            {description}
          </p>
        )}
        <p className="text-primary font-bold text-xl mt-2">
          {formatIDR(price)}
        </p>
        <div className="flex flex-wrap gap-1 mt-2">
          {tags.map((tag) => (
            <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        <button
          onClick={() => onAddToCart(id)}
          disabled={!inStock}
          className="mt-auto w-full px-4 py-3 min-h-[44px] bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label={inStock ? `Tambah ${title} ke keranjang` : `${title} habis stok`}
          role="button"
        >
          {inStock ? 'Tambah ke Keranjang' : 'Habis Stok'}
        </button>
      </div>
    </div>
  );
}
