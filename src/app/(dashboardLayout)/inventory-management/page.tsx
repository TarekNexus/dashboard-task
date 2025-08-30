"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import InventoryStatsCard from "@/components/inventory-management/InventoryStatsCard";
import InventorySearchBar from "@/components/inventory-management/InventorySearchBar";
import ProductTable from "@/components/inventory-management/ProductTable";

const InventoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    {
      name: "iPhone 14 Pro",
      sku: "IPH14P001",
      category: "Electronics",
      stock: 25,
      minStock: 10,
      status: "In Stock",
      price: "$999",
    },
    {
      name: "Samsung Galaxy S23",
      sku: "SAM23001",
      category: "Electronics",
      stock: 5,
      minStock: 10,
      status: "Low Stock",
      price: "$899",
    },
    {
      name: "MacBook Pro M2",
      sku: "MBP22001",
      category: "Computers",
      stock: 0,
      minStock: 5,
      status: "Out of Stock",
      price: "$1299",
    },
    {
      name: "AirPods Pro",
      sku: "APP22001",
      category: "Audio",
      stock: 45,
      minStock: 20,
      status: "In Stock",
      price: "$249",
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.price.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 py-6">
      {/* Add Product Button */}
      <div className="flex justify-end">
        <Button className="bg-gray-800 hover:bg-gray-900 text-white">
          + Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <InventoryStatsCard />

      {/* Inventory Management Section */}
      <div className="bg-white rounded-lg p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Inventory Management</h2>
          <p className="text-gray-600 text-sm">
            Track and manage your product inventory
          </p>
        </div>

        {/* Search and Filters */}
        <InventorySearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Product Table */}
        <ProductTable products={filteredProducts} />
      </div>
    </div>
  );
};

export default InventoryManagement;
