export type Product = { id: string; name: string; category: string; price: number; oldPrice?: number; description: string; color: string; image: string; badge?: string; fallback?: string | null };
export const categories = ["Todos", "Cocina", "Decoración", "Textiles", "Organización"] as const;
export const products: Product[] = [
  {
    "id": "mug",
    "name": "Taza de cerámica",
    "category": "Cocina",
    "price": 249,
    "description": "Taza decorativa para café o té, de estilo contemporáneo.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/6174506/pexels-photo-6174506.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": "mug",
    "oldPrice": 299,
    "badge": "Oferta"
  },
  {
    "id": "board",
    "name": "Tabla de madera",
    "category": "Cocina",
    "price": 349,
    "description": "Tabla de cocina de madera para preparar y servir alimentos.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/6208155/pexels-photo-6208155.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": null
  },
  {
    "id": "vase",
    "name": "Jarrón de cerámica",
    "category": "Decoración",
    "price": 399,
    "description": "Jarrón de tonos neutros para decorar mesas y repisas.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/8251758/pexels-photo-8251758.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": "plant",
    "oldPrice": 499,
    "badge": "Oferta"
  },
  {
    "id": "candle",
    "name": "Vela decorativa",
    "category": "Decoración",
    "price": 199,
    "description": "Vela para ambientar espacios con una iluminación cálida.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/8101124/pexels-photo-8101124.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": "candle"
  },
  {
    "id": "cushion",
    "name": "Cojín decorativo",
    "category": "Textiles",
    "price": 329,
    "description": "Cojín para complementar el sofá o una habitación.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/19977531/pexels-photo-19977531.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": null
  },
  {
    "id": "towels",
    "name": "Juego de toallas",
    "category": "Textiles",
    "price": 449,
    "description": "Juego de toallas suaves para el baño.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/7947260/pexels-photo-7947260.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": null,
    "oldPrice": 549,
    "badge": "Oferta"
  },
  {
    "id": "basket",
    "name": "Canasta organizadora",
    "category": "Organización",
    "price": 389,
    "description": "Canasta de fibra tejida para organizar artículos del hogar.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/34667258/pexels-photo-34667258.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": null
  },
  {
    "id": "plant",
    "name": "Planta con maceta",
    "category": "Decoración",
    "price": 279,
    "description": "Planta decorativa con maceta para interiores.",
    "color": "#e9e5dc",
    "image": "https://images.pexels.com/photos/16903700/pexels-photo-16903700.jpeg?auto=compress&cs=tinysrgb&w=900",
    "fallback": "plant"
  }
];
export const money = (value: number) => new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:2}).format(value);
