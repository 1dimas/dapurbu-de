import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/data/products.sample';

const mockProduct: Product = {
  id: '1',
  title: 'Test Product',
  price: 25000,
  imageUrl: '/test-image.jpg',
  tags: ['Test', 'Sample'],
  inStock: true,
  description: 'A test product description',
};

const mockOnAddToCart = jest.fn();

describe('ProductCard', () => {
  beforeEach(() => {
    mockOnAddToCart.mockClear();
  });

  it('renders product details correctly', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockOnAddToCart} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Rp 25.000')).toBeInTheDocument();
    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText('Sample')).toBeInTheDocument();
    expect(screen.getByText('A test product description')).toBeInTheDocument();
  });

  it('calls onAddToCart when button is clicked', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockOnAddToCart} />);

    const button = screen.getByRole('button', { name: /Tambah Test Product ke keranjang/i });
    fireEvent.click(button);

    expect(mockOnAddToCart).toHaveBeenCalledWith('1');
    expect(mockOnAddToCart).toHaveBeenCalledTimes(1);
  });

  it('disables button when out of stock', () => {
    const outOfStockProduct = { ...mockProduct, inStock: false };
    render(<ProductCard product={outOfStockProduct} onAddToCart={mockOnAddToCart} />);

    const button = screen.getByRole('button', { name: /Test Product habis stok/i });
    expect(button).toBeDisabled();
    expect(screen.getByText('Habis Stok')).toBeInTheDocument();
  });
});
