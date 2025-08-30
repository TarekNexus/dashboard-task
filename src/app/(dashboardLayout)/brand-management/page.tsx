"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ArrowUpDown, Star } from "lucide-react";

const BrandManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const stats = [
    {
      title: "Total Brands",
      value: "24",
      subtitle: "+2 this month",
      icon: "📊",
      color: "text-purple-600",
    },
    {
      title: "Active Brands",
      value: "21",
      subtitle: "87.5% of total",
      icon: "✅",
      color: "text-green-600",
    },
    {
      title: "Top Brand Products",
      value: "234",
      subtitle: "Best selling",
      icon: "🏆",
      color: "text-pink-600",
    },
    {
      title: "Avg Rating",
      value: "4.6",
      subtitle: "Out of 5",
      icon: "⭐",
      color: "text-yellow-600",
    },
  ];

  const brands = [
    {
      name: "Apple",
      category: "Premium technology products",
      status: "Pending",
      products: 156,
      rating: 4.8,
      logo: "Ap",
    },
    {
      name: "Samsung",
      category: "Electronics and mobile devices",
      status: "Pending",
      products: 89,
      rating: 4.6,
      logo: "Sa",
    },
    {
      name: "Sony",
      category: "Entertainment and electronics",
      status: "Inactive",
      products: 67,
      rating: 4.5,
      logo: "So",
    },
    {
      name: "Sony",
      category: "Entertainment and electronics",
      status: "Pending",
      products: 67,
      rating: 4.8,
      logo: "Ap",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Inactive":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredBrands = brands.filter(
    (brand) =>
      brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 py-6">
      {/* Add Brand Button */}
      <div className="flex justify-end">
        <Button className="bg-gray-800 hover:bg-gray-900 text-white">
          + Add Brand
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.subtitle}</p>
                </div>
                <div className={`text-2xl ${stat.color}`}>{stat.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Brand Management Section */}
      <div className="bg-white rounded-lg p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Brand Management</h2>
          <p className="text-gray-600 text-sm">
            Manage your product brands and suppliers
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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

        {/* Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBrands.map((brand, index) => (
            <Card key={index} className="p-4">
              <CardContent className="p-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-semibold">
                      {brand.logo}
                    </div>
                    <div>
                      <h3 className="font-semibold">{brand.name}</h3>
                      <p className="text-sm text-gray-600">{brand.category}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(brand.status)}>
                    {brand.status}
                  </Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Products</span>
                    <span className="font-medium">{brand.products}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{brand.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    View Products
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandManagement;
