export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  highlights: string[];
}

export const products: Product[] = [
  {
    id: "cpu-1",
    name: "Intel Core i9-14900K",
    subtitle: "24-Core, 5.8GHz, Unlocked Desktop Processor",
    category: "CPU",
    price: 589.99,
    stock: 15,
    description: "The Intel Core i9-14900K is a high-performance desktop processor featuring 24 cores (8 Performance-cores + 16 Efficient-cores) with clock speeds up to 5.8GHz. Built for gamers, creators, and professionals who demand maximum performance.",
    highlights: [
      "24-core, 32-thread architecture",
      "Up to 5.8GHz max turbo frequency",
      "Supports DDR5 memory",
      "PCIe 5.0 support",
      "Intel UHD Graphics 770"
    ]
  },
  {
    id: "cpu-2",
    name: "AMD Ryzen 9 7950X",
    subtitle: "16-Core, 5.7GHz, Desktop Processor",
    category: "CPU",
    price: 699.99,
    stock: 12,
    description: "The AMD Ryzen 9 7950X is a powerful 16-core desktop processor designed for extreme performance. Perfect for content creators, streamers, and gaming enthusiasts who need uncompromising processing power.",
    highlights: [
      "16-core, 32-thread architecture",
      "Up to 5.7GHz max boost",
      "Supports DDR5 memory",
      "PCIe 5.0 support",
      "AMD 3D V-Cache technology"
    ]
  },
  {
    id: "gpu-1",
    name: "NVIDIA GeForce RTX 4090",
    subtitle: "24GB GDDR6X, DLSS 3, Ray Tracing",
    category: "GPU",
    price: 1599.99,
    stock: 8,
    description: "The GeForce RTX 4090 is the ultimate GPU for gamers and creators. With 24GB of GDDR6X memory and advanced ray tracing capabilities, it delivers unprecedented performance for 4K gaming and creative workflows.",
    highlights: [
      "24GB GDDR6X memory",
      "DLSS 3 with Frame Generation",
      "Advanced ray tracing",
      "AV1 encoding support",
      "PCIe 4.0 interface"
    ]
  },
  {
    id: "gpu-2",
    name: "AMD Radeon RX 7900 XTX",
    subtitle: "24GB GDDR6, Ray Tracing, High Performance",
    category: "GPU",
    price: 999.99,
    stock: 10,
    description: "The AMD Radeon RX 7900 XTX offers exceptional performance with 24GB of GDDR6 memory. Built for gamers and creators who demand high frame rates and smooth gaming experiences.",
    highlights: [
      "24GB GDDR6 memory",
      "Ray tracing acceleration",
      "High-efficiency architecture",
      "PCIe 4.0 interface",
      "Large L3 cache"
    ]
  },
  {
    id: "ram-1",
    name: "Corsair Vengeance RGB Pro 32GB",
    subtitle: "DDR5-6000, CL30, RGB Lighting",
    category: "RAM",
    price: 189.99,
    stock: 25,
    description: "High-performance DDR5 memory with RGB lighting. Perfect for gaming and content creation with fast speeds and low latency.",
    highlights: [
      "32GB (2x16GB) kit",
      "DDR5-6000 speed",
      "CL30 latency",
      "RGB lighting",
      "XMP 3.0 support"
    ]
  },
  {
    id: "ram-2",
    name: "G.Skill Trident Z5 Neo 64GB",
    subtitle: "DDR5-6400, CL32, RGB",
    category: "RAM",
    price: 299.99,
    stock: 18,
    description: "Premium DDR5 memory kit with massive 64GB capacity. Ideal for heavy multitasking, video editing, and memory-intensive applications.",
    highlights: [
      "64GB (2x32GB) kit",
      "DDR5-6400 speed",
      "CL32 latency",
      "RGB lighting",
      "AMD EXPO support"
    ]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(product => 
    product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
  );
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}