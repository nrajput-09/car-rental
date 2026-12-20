import tharImg from "../assets/india/thar.jpg";
import nexonEvImg from "../assets/india/nexon-ev.jpg";
import cretaImg from "../assets/india/creta.jpg";
import innovaCrystaImg from "../assets/india/innova-crysta.jpg";
import hondaCityImg from "../assets/india/honda-city.jpg";
import swiftImg from "../assets/india/swift.jpg";
import ertigaImg from "../assets/india/ertiga.jpg";
import harrierImg from "../assets/india/harrier.jpg";
import scorpioWhiteImg from "../assets/car5.png";
import scorpioBlueImg from "../assets/car6.png";

export const formatINR = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

export const FLEET_CATEGORIES = ["All", "Hatchback", "Sedan", "SUV", "MPV", "EV"];

export const CARS = [
  {
    id: "mahindra-thar-4x4",
    name: "Mahindra Thar 4x4",
    category: "SUV",
    price: 3900,
    image: tharImg,
    transmission: "Automatic",
    seats: 4,
    fuel: "Diesel",
    mileage: "15 km/L",
    year: 2025,
    description:
      "Built for Leh-Ladakh, Goa coastlines, and rugged weekend escapes. 4x4 capable with FASTag ready.",
  },
  {
    id: "tata-harrier",
    name: "Tata Harrier",
    category: "SUV",
    price: 3700,
    image: harrierImg,
    transmission: "Automatic",
    seats: 5,
    fuel: "Diesel",
    mileage: "16 km/L",
    year: 2025,
    description:
      "Commanding highway SUV with connected LED lighting, plush cabin space, and confident stability at speed.",
  },
  {
    id: "hyundai-creta-sx",
    name: "Hyundai Creta SX",
    category: "SUV",
    price: 2600,
    image: cretaImg,
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    mileage: "17 km/L",
    year: 2025,
    description:
      "India's favorite mid-size SUV with panoramic sunroof, smooth automatic drive, and strong AC for city and highway.",
  },
  {
    id: "maruti-suzuki-swift",
    name: "Maruti Suzuki Swift",
    category: "Hatchback",
    price: 1500,
    image: swiftImg,
    transmission: "Manual",
    seats: 5,
    fuel: "Petrol",
    mileage: "24 km/L",
    year: 2025,
    description:
      "Easy city hatchback with standout mileage, light steering for traffic, and simple parking everywhere.",
  },
  {
    id: "honda-city-zx",
    name: "Honda City ZX",
    category: "Sedan",
    price: 2200,
    image: hondaCityImg,
    transmission: "Automatic",
    seats: 5,
    fuel: "Petrol",
    mileage: "18 km/L",
    year: 2025,
    description:
      "Refined executive sedan ideal for airport runs, expressway cruises, and business trips across Indian metros.",
  },
  {
    id: "tata-nexon-ev",
    name: "Tata Nexon EV",
    category: "EV",
    price: 2400,
    image: nexonEvImg,
    transmission: "Automatic",
    seats: 5,
    fuel: "Electric",
    mileage: "465 km range",
    year: 2025,
    description:
      "Zero-emission compact SUV ideal for daily metro commutes and airport runs with fast-charging support.",
  },
  {
    id: "maruti-suzuki-ertiga",
    name: "Maruti Suzuki Ertiga",
    category: "MPV",
    price: 2300,
    image: ertigaImg,
    transmission: "Manual",
    seats: 7,
    fuel: "Petrol",
    mileage: "20 km/L",
    year: 2025,
    description:
      "Practical seven-seater MPV tuned for budget-friendly family outings, airport drops, and weekend drives.",
  },
  {
    id: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "MPV",
    price: 3500,
    image: innovaCrystaImg,
    transmission: "Manual",
    seats: 7,
    fuel: "Diesel",
    mileage: "14 km/L",
    year: 2025,
    description:
      "The gold standard for Indian family outstation trips, highway comfort, and airport transfers with full luggage room.",
  },
  {
    id: "mahindra-scorpio-classic",
    name: "Mahindra Scorpio Classic",
    category: "SUV",
    price: 2900,
    image: scorpioWhiteImg,
    transmission: "Manual",
    seats: 7,
    fuel: "Diesel",
    mileage: "15 km/L",
    year: 2024,
    description:
      "Commanding highway SUV built for rough roads, hill stations, and group road trips across India.",
  },
  {
    id: "mahindra-scorpio-s11",
    name: "Mahindra Scorpio S11",
    category: "SUV",
    price: 3200,
    image: scorpioBlueImg,
    transmission: "Manual",
    seats: 7,
    fuel: "Diesel",
    mileage: "15 km/L",
    year: 2024,
    description:
      "Spacious seven-seat SUV popular for outstation family trips, corporate travel, and wedding convoys.",
  },
];

export const POPULAR_ROUTES = [
  "Delhi → Jaipur",
  "Mumbai → Lonavala",
  "Bengaluru → Mysuru",
  "Hyderabad → Warangal",
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pick car & drive mode",
    description:
      "Browse our Indian fleet by category, choose Self-Drive or With Driver, and pick your dates and city hub.",
  },
  {
    step: "02",
    title: "Verify DL online",
    description:
      "Share your Indian Driving License details once during confirmation — no printed paperwork or counter queues.",
  },
  {
    step: "03",
    title: "Drive away FASTag ready",
    description:
      "Collect your sanitized vehicle at the hub or opt for doorstep/airport delivery with 24/7 highway support.",
  },
];

export const PICKUP_HUBS = [
  "Delhi NCR — IGI Airport T3",
  "Mumbai — CSMIA Airport",
  "Bengaluru — Indiranagar Hub",
  "Hyderabad — HITEC City Hub",
  "Jaipur — MI Road Hub",
];
