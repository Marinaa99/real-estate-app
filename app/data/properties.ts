export type Spec = { label: string; value: string };
export type FloorPlan = { level: string; image: string };
export type PropertyType = "Villa" | "Apartment" | "Penthouse" | "House";

export type Property = {
  slug: string;
  name: string;
  type: PropertyType;
  price: number; 
  status: string;
  description: string;
  specs: Spec[];
  images: string[];
  floorPlans: FloorPlan[];
  location: string;
  coordinates: string;
};

const gallery = (slug: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `/images/${slug}/${String(i + 1).padStart(2, "0")}.jpg`
  );


const defaultPlans: FloorPlan[] = [
  { level: "Level 01", image: "/images/plan-01.svg" },
  { level: "Level 02", image: "/images/plan-02.svg" },
];

export const properties: Property[] = [
  {
    slug: "residences-08",
    name: "Residences 08",
    type: "Villa",
    price: 4200000,
    status: "Available now",
    description:
      "Architectural residence with panoramic glazing and integrated landscape design.",
    specs: [
      { label: "Interior", value: "620 m²" },
      { label: "Outdoor Area", value: "340 m²" },
      { label: "Completion", value: "2026" },
      { label: "Architecture", value: "Studio Forma" },
    ],
    images: [
      "/images/residences-08/01.jpg",
      "/images/villa-aurelia/01.jpg",
      "/images/casa-lumen/01.jpg",
      "/images/sky-penthouse-21/01.jpg",
      "/images/residences-08/05.jpg",
      "/images/residences-08/06.jpg",
    ],
    floorPlans: defaultPlans,
    location: "Los Angeles, CA",
    coordinates: "36°01′12″N — 5°36′18″W",
  },
  {
    slug: "villa-aurelia",
    name: "Villa Aurelia",
    type: "Villa",
    price: 6800000,
    status: "Available now",
    description:
      "Mediterranean villa with terraced gardens, infinity pool and uninterrupted sea views.",
    specs: [
      { label: "Interior", value: "780 m²" },
      { label: "Outdoor Area", value: "1 200 m²" },
      { label: "Completion", value: "2025" },
      { label: "Architecture", value: "Atelier Sol" },
    ],
    images: gallery("villa-aurelia", 5),
    floorPlans: defaultPlans,
    location: "Marbella, Spain",
    coordinates: "36°30′37″N — 4°53′00″W",
  },
  {
    slug: "casa-lumen",
    name: "Casa Lumen",
    type: "House",
    price: 2950000,
    status: "Under construction",
    description:
      "Jungle retreat in natural stone and timber, designed around light, shade and open courtyards.",
    specs: [
      { label: "Interior", value: "410 m²" },
      { label: "Outdoor Area", value: "560 m²" },
      { label: "Completion", value: "2027" },
      { label: "Architecture", value: "Taller Raíz" },
    ],
    images: gallery("casa-lumen", 5),
    floorPlans: defaultPlans,
    location: "Tulum, Mexico",
    coordinates: "20°12′41″N — 87°27′55″W",
  },
  {
    slug: "sky-penthouse-21",
    name: "Sky Penthouse 21",
    type: "Penthouse",
    price: 9500000,
    status: "Coming soon",
    description:
      "Full-floor penthouse with living room and a private rooftop overlooking the marina.",
    specs: [
      { label: "Interior", value: "540 m²" },
      { label: "Terrace", value: "220 m²" },
      { label: "Completion", value: "2026" },
      { label: "Architecture", value: "Linea Studio" },
    ],
    images: gallery("sky-penthouse-21", 5),
    floorPlans: defaultPlans,
    location: "Dubai Marina, UAE",
    coordinates: "25°04′49″N — 55°08′20″E",
  }
];
