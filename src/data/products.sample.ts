export interface Product {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  tags: string[];
  inStock: boolean;
  description?: string;
}

export const sampleProducts: Product[] = [
  {
    id: '1',
    title: 'Nastar Original',
    price: 25000,
    imageUrl: '/images/nas.jpeg',
    tags: ['Lebaran', 'Klasik'],
    inStock: true,
    description: 'Rasa klasik dengan selai nanas homemade 🍍',
  },
  {
    id: '2',
    title: 'Nastar Keju Premium',
    price: 35000,
    imageUrl: '/images/nastar.jpeg',
    tags: ['Premium', 'Keju'],
    inStock: true,
    description: 'Lezat dengan taburan keju edam 🧀',
  },
  {
    id: '3',
    title: 'Nastar Special Lebaran',
    price: 45000,
    imageUrl: '/images/nas.jpeg',
    tags: ['Special', 'Hampers'],
    inStock: true,
    description: 'Kemas cantik, cocok untuk hampers 🎁',
  },
  {
    id: '4',
    title: 'Kue Kering Mix',
    price: 30000,
    imageUrl: '/images/nastar.jpeg',
    tags: ['Mix', 'Assorted'],
    inStock: false,
    description: 'Campuran berbagai kue kering lezat',
  },
  {
    id: '5',
    title: 'Putri Salju',
    price: 28000,
    imageUrl: '/images/nas.jpeg',
    tags: ['Salju', 'Manis'],
    inStock: true,
    description: 'Kue putri salju renyah dan manis',
  },
  {
    id: '6',
    title: 'Kaastengel',
    price: 32000,
    imageUrl: '/images/nastar.jpeg',
    tags: ['Keju', 'Gurih'],
    inStock: true,
    description: 'Kaastengel keju gurih untuk camilan',
  },
  // Add more if needed for 3-4 col demo
  {
    id: '7',
    title: 'Bolu Kukus',
    price: 40000,
    imageUrl: '/images/nas.jpeg',
    tags: ['Bolu', 'Segar'],
    inStock: true,
    description: 'Bolu kukus lembut dan segar',
  },
  {
    id: '8',
    title: 'Risol Mayo',
    price: 22000,
    imageUrl: '/images/nastar.jpeg',
    tags: ['Risol', 'Mayo'],
    inStock: true,
    description: 'Risol isi mayo creamy',
  },
];
