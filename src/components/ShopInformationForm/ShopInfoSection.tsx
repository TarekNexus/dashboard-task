/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Store, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";

export default function ShopInfoSection({
  formData,
  handleInputChange,
  logoUrl,
  handleImageUpload,
  isUploading,
}: {
  formData: any;
  handleInputChange: (field: string, value: string) => void;
  logoUrl: string;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isUploading: boolean;
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
            <Store className="h-4 w-4 text-purple-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">
            Shop Information
          </h2>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          Basic details about your shop
        </p>
      </div>
      <div className="p-6 space-y-6">
        {/* Logo Uploader */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Shop Logo</Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
            {logoUrl ? (
              <Image
                src={logoUrl || "/placeholder.svg"}
                alt="Shop Logo"
                className="h-16 w-16 mx-auto mb-2 rounded object-cover"
              />
            ) : (
              <Store className="h-12 w-12 mx-auto mb-2 text-gray-400" />
            )}
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
              <button
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                disabled={isUploading}
              >
                <Upload className="h-4 w-4 mr-2" />
                {isUploading ? "Uploading..." : "Upload Image"}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Recommended 400x400px max 2mb
            </p>
          </div>
        </div>

        {/* Name & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Shop Name *
            </Label>
            <Input
              placeholder="Enter shop name"
              value={formData.shopName}
              onChange={(e) => handleInputChange("shopName", e.target.value)}
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              Category *
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleInputChange("category", value)}
            >
              <SelectTrigger className="border-gray-300">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="books">Books</SelectItem>
                <SelectItem value="home">Home & Garden</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="food">Food & Beverages</SelectItem>
                <SelectItem value="beauty">Beauty & Personal Care</SelectItem>
                <SelectItem value="toys">Toys & Games</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">
            Description
          </Label>
          <Textarea
            className="min-h-[100px] border-gray-300 resize-none"
            placeholder="Describe your shop and what you sell..."
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
          />
          <p className="text-xs text-gray-500">
            This will be displayed on your home page
          </p>
        </div>
      </div>
    </div>
  );
}
