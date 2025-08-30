"use client";
import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Monitor,
  Watch,
  Home,
  Dumbbell,
  Gamepad2,
  Heart,
  Book,
} from "lucide-react";
import { CategoryCards } from "@/components/categorise/CategoryCards";
import { FilterBar } from "@/components/categorise/FilterTabs";
import HeaderActions from "@/components/categorise/HeaderActions";
import ProductTable from "@/components/categorise/ProductTable";
import PaginationControls from "@/components/categorise/PaginationControls";

const categories = [
  { id: 1, name: "Electronics", icon: Monitor, bgColor: "bg-gray-100" },
  { id: 3, name: "Accessories", icon: Watch, bgColor: "bg-gray-100" },
  { id: 4, name: "Home & Kitchen", icon: Home, bgColor: "bg-green-50" },
  { id: 5, name: "Sports & Outdoors", icon: Dumbbell, bgColor: "bg-orange-50" },
  { id: 6, name: "Toys & Games", icon: Gamepad2, bgColor: "bg-blue-50" },
  { id: 7, name: "Health & Fitness", icon: Heart, bgColor: "bg-pink-50" },
  { id: 9, name: "Books", icon: Book, bgColor: "bg-purple-50" },
  { id: 10, name: "Books", icon: Book, bgColor: "bg-purple-50" },
  { id: 11, name: "Books", icon: Book, bgColor: "bg-purple-50" },
];

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "01-01-2025",
    order: 25,
    category: "Electronics",
    featured: true,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "02-01-2025",
    order: 30,
    category: "Electronics",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 3,
    name: "Smart Watch",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "03-01-2025",
    order: 15,
    category: "Wearables",
    featured: true,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 4,
    name: "Gaming Mouse",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "04-01-2025",
    order: 40,
    category: "Computers",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "05-01-2025",
    order: 20,
    category: "Computers",
    featured: false,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 6,
    name: "4K Monitor",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "06-01-2025",
    order: 10,
    category: "Computers",
    featured: true,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 7,
    name: "Wireless Charger",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "07-01-2025",
    order: 50,
    category: "Accessories",
    featured: false,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 8,
    name: "Fitness Tracker",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "08-01-2025",
    order: 35,
    category: "Wearables",
    featured: true,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 9,
    name: "Smartphone Gimbal",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "09-01-2025",
    order: 12,
    category: "Photography",
    featured: false,
    onSale: false,
    outOfStock: true,
  },
  {
    id: 10,
    name: "Action Camera",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "10-01-2025",
    order: 18,
    category: "Photography",
    featured: true,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 11,
    name: "Drone with Camera",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "11-01-2025",
    order: 8,
    category: "Photography",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 12,
    name: "USB-C Hub",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "12-01-2025",
    order: 60,
    category: "Accessories",
    featured: true,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 13,
    name: "Laptop Backpack",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "13-01-2025",
    order: 25,
    category: "Bags",
    featured: false,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 14,
    name: "Portable SSD",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "14-01-2025",
    order: 22,
    category: "Computers",
    featured: true,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 15,
    name: "Noise Cancelling Earbuds",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "15-01-2025",
    order: 45,
    category: "Electronics",
    featured: true,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 16,
    name: "Smart Light Bulb",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "16-01-2025",
    order: 55,
    category: "Smart Home",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 17,
    name: "Electric Toothbrush",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "17-01-2025",
    order: 38,
    category: "Health",
    featured: false,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 18,
    name: "Smart Thermostat",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "18-01-2025",
    order: 5,
    category: "Smart Home",
    featured: true,
    onSale: false,
    outOfStock: true,
  },
  {
    id: 19,
    name: "VR Headset",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "19-01-2025",
    order: 7,
    category: "Gaming",
    featured: true,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 20,
    name: "Gaming Chair",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "20-01-2025",
    order: 10,
    category: "Gaming",
    featured: false,
    onSale: false,
    outOfStock: false,
  },
  {
    id: 21,
    name: "Wireless Mouse",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "21-01-2025",
    order: 48,
    category: "Computers",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
  {
    id: 2,
    name: "Men's T-Shirt",
    image: "/placeholder.svg?height=40&width=40",
    createdDate: "01-01-2025",
    order: 20,
    category: "Fashion",
    featured: false,
    onSale: true,
    outOfStock: false,
  },
];

const CategoryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Product");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  const filterTabs = useMemo(
    () => [
      {
        name: "All Product",
        count: products.length,
        active: activeFilter === "All Product",
      },
      {
        name: "Featured Products",
        count: products.filter((p) => p.featured).length,
        active: activeFilter === "Featured Products",
      },
      {
        name: "On Sale",
        count: products.filter((p) => p.onSale).length,
        active: activeFilter === "On Sale",
      },
      {
        name: "Out of Stock",
        count: products.filter((p) => p.outOfStock).length,
        active: activeFilter === "Out of Stock",
      },
    ],
    [activeFilter]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (activeFilter === "Featured Products" && !product.featured)
        return false;
      if (activeFilter === "On Sale" && !product.onSale) return false;
      if (activeFilter === "Out of Stock" && !product.outOfStock) return false;

      if (
        searchQuery.trim() &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [activeFilter, searchQuery]);

  // Pagination: slice filtered products for current page
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Reset current page if filteredProducts length changes and currentPage is out of range
  useMemo(() => {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [filteredProducts.length, currentPage]);

  const handleProductAction = (action: string, id: number) => {
    console.log(`${action} product with ID: ${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="w-full space-y-6">
        <HeaderActions />
        <CategoryCards categories={categories} />

        {/* Filter + Search Bar */}
        <FilterBar
          tabs={filterTabs}
          activeFilter={activeFilter}
          setActiveFilter={(filter) => {
            setActiveFilter(filter);
            setCurrentPage(1); // Reset page on filter change
          }}
          searchQuery={searchQuery}
          setSearchQuery={(query) => {
            setSearchQuery(query);
            setCurrentPage(1); // Reset page on search change
          }}
        />

        {/* Product Table */}
        <Card>
          <CardContent className="p-0">
            {filteredProducts.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                Product Not Found
              </div>
            ) : (
              <ProductTable
                products={paginatedProducts}
                onAction={handleProductAction}
              />
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        <PaginationControls
          currentPage={currentPage}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
};

export default CategoryPage;
