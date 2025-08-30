"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Search,
  Filter,
  ArrowUpDown,
  Folder,
  Smartphone,
  Laptop,
  Shirt,
  Dumbbell,
  Book,
  Heart,
  Gamepad2,
  Headphones,
  Monitor,
  Home,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// categories used for cards (icon is component type)
const categories = [
  {
    id: 1,
    name: "Electronics",
    icon: Monitor,
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
  },
  {
    id: 2,
    name: "Accessories",
    icon: Headphones,
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
  },
  {
    id: 3,
    name: "Home & Kitchen",
    icon: Home,
    bgColor: "bg-green-100",
    textColor: "text-green-700",
  },
  {
    id: 4,
    name: "Sports & Outdoors",
    icon: Dumbbell,
    bgColor: "bg-orange-100",
    textColor: "text-orange-700",
  },
  {
    id: 5,
    name: "Toys & Games",
    icon: Gamepad2,
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
  },
  {
    id: 6,
    name: "Health & Fitness",
    icon: Heart,
    bgColor: "bg-pink-100",
    textColor: "text-pink-700",
  },
  {
    id: 7,
    name: "Books",
    icon: Book,
    bgColor: "bg-purple-100",
    textColor: "text-purple-700",
  },
  {
    id: 8,
    name: "Books",
    icon: Book,
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-700",
  },
];

type Category = {
  name: string;
  parent: string;
  products: number;
  subcategories: number;
  status: "Active" | "Inactive" | string;
  description: string;
  icon: React.ReactNode;
};

export default function CategoryManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const categoryList: Category[] = [
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Electronics",
      parent: "---",
      products: 456,
      subcategories: 8,
      status: "Active",
      description: "Electronic devices and gadgets",
      icon: <Folder className="w-5 h-5" />,
    },
    {
      name: "Smartphones",
      parent: "Electronics",
      products: 123,
      subcategories: 3,
      status: "Active",
      description: "Mobile phones and accessories",
      icon: <Smartphone className="w-5 h-5" />,
    },
    {
      name: "Laptops",
      parent: "Electronics",
      products: 89,
      subcategories: 1,
      status: "Active",
      description: "Portable computers",
      icon: <Laptop className="w-5 h-5" />,
    },
    {
      name: "Clothing",
      parent: "---",
      products: 234,
      subcategories: 12,
      status: "Active",
      description: "Fashion and apparel",
      icon: <Shirt className="w-5 h-5" />,
    },
    {
      name: "Sports",
      parent: "---",
      products: 167,
      subcategories: 6,
      status: "Active",
      description: "Sports equipment and gear",
      icon: <Dumbbell className="w-5 h-5" />,
    },
    {
      name: "Books",
      parent: "---",
      products: 45,
      subcategories: 4,
      status: "Inactive",
      description: "Books and publications",
      icon: <Book className="w-5 h-5" />,
    },
  ];

  function getStatusColor(status: string) {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Inactive":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }

  // Filter categories by search term
  const filteredCategories = categoryList.filter((cat) => {
    const term = searchTerm.toLowerCase();
    return (
      cat.name.toLowerCase().includes(term) ||
      cat.parent.toLowerCase().includes(term) ||
      cat.description.toLowerCase().includes(term)
    );
  });

  // Pagination variables
  const ITEMS_PER_PAGE = 4;
  const totalPages = Math.ceil(filteredCategories.length / ITEMS_PER_PAGE);

  // Slice categories to show current page
  const startIdx = currentPage * ITEMS_PER_PAGE;
  const currentItems = filteredCategories.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  // Pagination handlers
  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="space-y-6 py-6">
      {/* Add Category Button */}
      <div className="flex justify-end">
        <Button className="bg-gray-800 hover:bg-gray-900 text-white">+ Add Category</Button>
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(0); // reset page on search
            }}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="w-4 h-4 mr-2" />
            Sort
          </Button>
        </div>
      </div>

      {/* Pagination Arrows and Cards */}
      <div className="relative w-full">
        {/* Left Arrow */}
        {totalPages > 1 && (
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            aria-label="Previous Page"
            className={`absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md hover:bg-gray-100 transition ${
              currentPage === 0 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>
        )}

        {/* Cards Grid */}
        <div
          className="
            grid gap-4 px-4 py-4
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-4
          "
        >
          {currentItems.map(({ name, icon }) => (
            <Card
              key={name}
              className="w-full cursor-pointer transition-all hover:shadow-md bg-gray-100"
            >
              <CardContent className="flex items-center gap-3 py-4 px-3">
                <div className="text-2xl shrink-0">{icon}</div>
                <span className="text-sm font-medium text-gray-700 truncate w-full">{name}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Right Arrow */}
        {totalPages > 1 && (
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages - 1}
            aria-label="Next Page"
            className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md hover:bg-gray-100 transition ${
              currentPage === totalPages - 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>
        )}
      </div>

      {/* Category Management Table */}
      <div className="bg-white rounded-lg p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Category Management</h2>
          <p className="text-gray-600 text-sm">Manage your product brands and suppliers</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Parent</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Products</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Subcategories</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Description</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="text-blue-600">{category.icon}</div>
                        <span className="font-medium">{category.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-600">{category.parent}</td>
                    <td className="py-4 px-4">{category.products}</td>
                    <td className="py-4 px-4">{category.subcategories}</td>
                    <td className="py-4 px-4">
                      <Badge className={getStatusColor(category.status)}>{category.status}</Badge>
                    </td>
                    <td className="py-4 px-4 text-gray-600 max-w-xs truncate">{category.description}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">View</Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-500">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
