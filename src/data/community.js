import {
  HandHeart,
  HeartHandshake,
  Utensils,
  Droplets,
  Gift,
  Search,
  Flag,
  Users,
} from "lucide-react";

export const categories = [
  { name: "Request Help", icon: HandHeart, color: "#2563eb" },
  { name: "Offer Help", icon: HeartHandshake, color: "#059669" },
  { name: "Food Donation", icon: Utensils, color: "#ea580c" },
  { name: "Blood Donation", icon: Droplets, color: "#dc2626" },
  { name: "Item Donation", icon: Gift, color: "#9333ea" },
  { name: "Lost & Found", icon: Search, color: "#0891b2" },
  { name: "Civic Issues", icon: Flag, color: "#ca8a04" },
  { name: "Volunteering", icon: Users, color: "#4f46e5" },
];

const samples = [
  ["Request Help", "Need help with Java programming",
    "Looking for someone to help me understand Java concepts.",
    "College Campus", "Active"],

  ["Offer Help", "Free mathematics tutoring",
    "I can help students with mathematics during weekends.",
    "Bengaluru", "Active"],

  ["Food Donation", "Surplus food available",
    "Looking for a verified NGO to collect surplus food.",
    "AECS Layout", "Active"],

  ["Blood Donation", "Blood donor awareness drive",
    "Looking for volunteers for a blood donation camp.",
    "Bengaluru", "Active"],

  ["Item Donation", "Engineering books available",
    "Free engineering textbooks for students.",
    "College Campus", "Active"],

  ["Lost & Found", "Lost wallet near college",
    "A black wallet was lost near the college entrance.",
    "College Campus", "Active"],

  ["Civic Issues", "Broken streetlight",
    "The streetlight near our residential area is not working.",
    "AECS Layout", "Resolved"],

  ["Volunteering", "Community cleanup drive",
    "Join us to clean our neighbourhood this weekend.",
    "Bengaluru", "Active"],
];

export const initialPosts = samples.map((item, index) => ({
  id: `demo-${index}`,
  category: item[0],
  title: item[1],
  description: item[2],
  location: item[3],
  status: item[4],
  author: "Demo Member",
  createdAt: new Date().toISOString(),
  isDemo: true,
}));