// app/shops/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { StatsCard } from "@/components/all-shop/stats-card";
import { SearchAndFilters } from "@/components/all-shop/search-filters";
import { ShopCard } from "@/components/all-shop/shop-card";

const statsData = [
  {
    title: "Total Shops",
    value: "5",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Orders",
    value: "1,069",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Total Orders",
    value: "5",
    icon: BarChart3,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Products",
    value: "5",
    icon: Package,
    color: "bg-pink-100 text-pink-600",
  },
];

const shopsData = [
  {
    id: 1,
    name: "TechGear Pro",
    tagline: "Prime Days",
    description: "Premium electronics and gadgets",
    location: "New York, NY",
    created: "Created 1/1/2024",
    revenue: "$45,230",
    orders: "234",
    products: "56",
    avatar: "TP",
    category: "Electronics",
    status: "Active",
  },
  {
    id: 2,
    name: "Fashion Forward",
    tagline: "Style Hub",
    description: "Trendy clothing for modern lifestyle",
    location: "Owner: CJ",
    created: "Created 2/20/2024",
    revenue: "$78,450",
    orders: "456",
    products: "89",
    avatar: "FF",
    category: "Fashion",
    status: "Active",
  },
  {
    id: 3,
    name: "Home Haven",
    tagline: "Decor Plus",
    description: "Beautiful home decor and furniture",
    location: "Owner: MH",
    created: "Created 3/15/2024",
    revenue: "$23,100",
    orders: "123",
    products: "34",
    avatar: "HH",
    category: "Home",
    status: "Active",
  },
  {
    id: 4,
    name: "Healthy Bites",
    tagline: "Prime Days",
    description: "Organic food and supplements",
    location: "New York, NY",
    created: "Created 1/10/2024",
    revenue: "$34,567",
    orders: "189",
    products: "67",
    avatar: "HB",
    category: "Food",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Sports Zone",
    tagline: "Gear Wilson",
    description: "Athletic gear and equipment",
    location: "Owner: CJ",
    created: "Created 5/1/2024",
    revenue: "$45,230",
    orders: "234",
    products: "56",
    avatar: "SZ",
    category: "Sports",
    status: "Active",
  },
  {
    id: 6,
    name: "Book Nook",
    tagline: "Read More",
    description: "Curated collection of books for all ages",
    location: "Boston, MA",
    created: "Created 4/5/2024",
    revenue: "$28,750",
    orders: "156",
    products: "42",
    avatar: "BN",
    category: "Books",
    status: "Active",
  },
  {
    id: 7,
    name: "Beauty Bliss",
    tagline: "Glow Up",
    description: "Premium skincare and makeup products",
    location: "Owner: AL",
    created: "Created 6/12/2024",
    revenue: "$62,340",
    orders: "287",
    products: "78",
    avatar: "BB",
    category: "Beauty",
    status: "Active",
  },
  {
    id: 8,
    name: "Pet Paradise",
    tagline: "Furry Friends",
    description: "Everything for your beloved pets",
    location: "Chicago, IL",
    created: "Created 3/22/2024",
    revenue: "$38,920",
    orders: "201",
    products: "65",
    avatar: "PP",
    category: "Pets",
    status: "Inactive",
  },
  {
    id: 9,
    name: "Gadget Galaxy",
    tagline: "Tech Tomorrow",
    description: "Cutting-edge technology and accessories",
    location: "Owner: RK",
    created: "Created 2/15/2024",
    revenue: "$85,600",
    orders: "312",
    products: "92",
    avatar: "GG",
    category: "Electronics",
    status: "Active",
  },
  {
    id: 10,
    name: "Outdoor Outfitters",
    tagline: "Adventure Awaits",
    description: "Camping and outdoor equipment",
    location: "Denver, CO",
    created: "Created 5/30/2024",
    revenue: "$41,280",
    orders: "178",
    products: "53",
    avatar: "OO",
    category: "Sports",
    status: "Active",
  },
];

export default function ShopsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const categories = [
    "all",
    "Electronics",
    "Fashion",
    "Home",
    "Food",
    "Sports",
  ];
  const statuses = ["all", "Active", "Inactive"];

  const filteredShops = shopsData.filter((shop) => {
    const matchesSearch =
      shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || shop.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "all" || shop.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleViewShop = (id: number) => {
    // Implement view logic
    console.log(`View shop ${id}`);
  };

  const handleEditShop = (id: number) => {
    // Implement edit logic
    console.log(`Edit shop ${id}`);
  };

  const handleDeleteShop = (id: number) => {
    // Implement delete logic
    console.log(`Delete shop ${id}`);
  };

  return (
    <div className="min-h-screen  bg-gray-50 p-4 md:p-6">
      <div className="w-full mx-auto space-y-6">
        {/* Header with Add Shop Button */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Shops</h1>
          <Link href={"/create-shop"}>
            <Button
              variant="default"
              className="bg-black text-white hover:bg-black/80"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Shop
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
            />
          ))}
        </div>

        {/* Search and Filters */}
        <SearchAndFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          categories={categories}
          statuses={statuses}
        />

        {/* Shops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShops.map((shop) => (
            <ShopCard
              key={shop.id}
              shop={shop}
              onView={handleViewShop}
              onEdit={handleEditShop}
              onDelete={handleDeleteShop}
            />
          ))}
        </div>

        {filteredShops.length === 0 && (
          <Card className="bg-white">
            <CardContent className="p-8 text-center">
              <p className="text-gray-500">
                No shops found matching your criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
