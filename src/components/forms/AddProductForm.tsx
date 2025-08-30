"use client";

import Image from "next/image";
import { useState } from "react";
import { Textarea } from "../shared/Textarea";
import { Toggle } from "../shared/Toggle";
import { Select } from "../shared/Select";
import { Button } from "../ui/button";
import { ImageUploader } from "../shared/ImageUploader";
import { Save } from "lucide-react";
import InputField from "../shared/InputField";

export default function AddProductForm() {
  const [highlight, setHighlight] = useState(true);
  const [isOn, setIsOn] = useState(false);

  return (
    <div
      className="grid grid-cols-1 xl:grid-cols-2 gap-6 2xl:gap-16 rounded-xl
     "
    >
      {/* LEFT COLUMN */}
      <div className="space-y-6 bg-white p-4 rounded-md">
        {/* basic details */}
        <h2 className="text-2xl font-semibold">Basic Details</h2>
        <InputField label="Product Name" placeholder="iPhone 15" />
        <Textarea
          label="Product Description"
          placeholder="Write something about the product..."
          rows={3}
        />
        {/* pricing */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Pricing</h2>
          <div className="flex items-center gap-4">
            <InputField label="Product Price" placeholder="৳2357" />
            <div className="mt-2">
              <Image src="/us-flag.png" alt="flag" fill className="w-6 h-6" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <InputField
              label="Discounted Price (Optional)"
              placeholder="৳235"
            />
            <Toggle label="Tax Included" options={["Yes", "No"]} />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Expiration</h2>
          <div className="flex gap-4">
            <InputField type="date" label="Start" />
            <InputField type="date" label="End" />
          </div>
        </div>
        {/* inventory */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Inventory</h2>
          <div className="flex gap-4 items-center">
            <InputField label="Stock Quantity" placeholder="Unlimited" />
            <Select
              label="Stock Status"
              options={["In Stock", "Out of Stock"]}
            />
          </div>
          {/* toggle */}
          <button
            role="switch"
            aria-checked={isOn}
            onClick={() => setIsOn(!isOn)}
            className={`w-14 h-6 flex items-center rounded-full p-1 cursor-pointer
        ${isOn ? "bg-zinc-800" : "bg-gray-300"} transition-colors duration-300`}
          >
            {/* Circle */}
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform
          ${isOn ? "translate-x-6" : "translate-x-0"}
          transition-transform duration-300`}
            />
          </button>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={highlight}
              onChange={() => setHighlight(!highlight)}
            />
            <label>Highlight this product in a featured section.</label>
          </div>
        </div>

        <div className="flex gap-4 mt-6 justify-end">
          <Button variant="outline">
            {" "}
            <Save /> Save to draft
          </Button>
          <Button>Publish Product</Button>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="space-y-6 bg-white p-4 rounded-md">
        <h2 className="text-xl font-semibold">Upload Product Image</h2>
        <ImageUploader />

        <h2 className="text-2xl font-semibold">Categories</h2>
        <Select
          label="Product Categories"
          options={["Smartphones", "Electronics"]}
        />
        <Select label="Product Tag" options={["Apple", "iPhone"]} />

        <div>
          <label className="font-medium block mb-2">Select your color</label>
          <div className="flex gap-2">
            {[
              "bg-red-200",
              "bg-green-200",
              "bg-yellow-100",
              "bg-gray-300",
              "bg-black",
            ].map((color, i) => (
              <div
                key={i}
                className={`${color} w-10 h-10 rounded cursor-pointer border`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
