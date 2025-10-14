'use client';

import Link from 'next/link';
import { Home, Grid3X3, ShoppingCart, User } from 'lucide-react';

export default function MobileNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border md:hidden"
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="flex justify-around items-center h-14 px-2">
        <Link
          href="/"
          className="flex flex-col items-center justify-center min-w-16 py-1 text-muted-foreground hover:text-primary focus:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label="Navigate to Home"
        >
          <Home size={20} />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link
          href="/categories"
          className="flex flex-col items-center justify-center min-w-16 py-1 text-muted-foreground hover:text-primary focus:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label="Navigate to Categories"
        >
          <Grid3X3 size={20} />
          <span className="text-xs mt-1">Categories</span>
        </Link>
        <Link
          href="/cart"
          className="flex flex-col items-center justify-center min-w-16 py-1 text-muted-foreground hover:text-primary focus:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label="Navigate to Cart"
        >
          <ShoppingCart size={20} />
          <span className="text-xs mt-1">Cart</span>
        </Link>
        <Link
          href="/profile"
          className="flex flex-col items-center justify-center min-w-16 py-1 text-muted-foreground hover:text-primary focus:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label="Navigate to Profile"
        >
          <User size={20} />
          <span className="text-xs mt-1">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
