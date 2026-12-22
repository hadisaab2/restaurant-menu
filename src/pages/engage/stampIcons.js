/**
 * Stamp icons the owner can pick for the loyalty card. Keys match
 * services/engage/cardDesign.js ICONS on the backend.
 */
import { FaStar, FaHeart, FaFire, FaLeaf } from "react-icons/fa6";
import {
  GiPizzaSlice, GiCoffeeCup, GiHamburger, GiDonut, GiIceCreamCone, GiCroissant, GiCakeSlice, GiCupcake,
  GiKebabSpit, GiSushis, GiTacos, GiFrenchFries, GiChickenLeg, GiSodaCan, GiOrangeSlice, GiCrown,
} from "react-icons/gi";

export const STAMP_ICONS = [
  { key: "star", label: "Star", Icon: FaStar },
  { key: "heart", label: "Heart", Icon: FaHeart },
  { key: "pizza", label: "Pizza slice", Icon: GiPizzaSlice },
  { key: "coffee", label: "Coffee", Icon: GiCoffeeCup },
  { key: "burger", label: "Burger", Icon: GiHamburger },
  { key: "donut", label: "Donut", Icon: GiDonut },
  { key: "icecream", label: "Ice cream", Icon: GiIceCreamCone },
  { key: "croissant", label: "Croissant", Icon: GiCroissant },
  { key: "cake", label: "Cake", Icon: GiCakeSlice },
  { key: "cupcake", label: "Cupcake", Icon: GiCupcake },
  { key: "shawarma", label: "Shawarma", Icon: GiKebabSpit },
  { key: "sushi", label: "Sushi", Icon: GiSushis },
  { key: "taco", label: "Taco", Icon: GiTacos },
  { key: "fries", label: "Fries", Icon: GiFrenchFries },
  { key: "chicken", label: "Chicken", Icon: GiChickenLeg },
  { key: "drink", label: "Soft drink", Icon: GiSodaCan },
  { key: "juice", label: "Juice", Icon: GiOrangeSlice },
  { key: "flame", label: "Flame", Icon: FaFire },
  { key: "leaf", label: "Leaf", Icon: FaLeaf },
  { key: "crown", label: "Crown", Icon: GiCrown },
];

export const iconFor = (key) => (STAMP_ICONS.find((i) => i.key === key) || STAMP_ICONS[0]).Icon;

export const CARD_DESIGNS = [
  { key: "wallet", label: "Wallet", hint: "Your brand colour, glossy" },
  { key: "midnight", label: "Midnight", hint: "Black and gold, premium" },
  { key: "kraft", label: "Kraft", hint: "Paper stamp card" },
  { key: "minimal", label: "Minimal", hint: "White and clean" },
  { key: "photo", label: "Photo", hint: "Your photo behind" },
  { key: "neon", label: "Neon", hint: "Dark with a glow" },
];
