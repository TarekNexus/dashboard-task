/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import BusinessAddressSection from "@/components/ShopInformationForm/BusinessAddressSection";
import ContactInfoSection from "@/components/ShopInformationForm/ContactInfoSection";
import FormActions from "@/components/ShopInformationForm/FormActions";
import OperationalSettingsSection from "@/components/ShopInformationForm/OperationalSettingsSection";
import ShopInfoSection from "@/components/ShopInformationForm/ShopInfoSection";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ShopInformationForm() {
  const [formData, setFormData] = useState({
    shopName: "",
    category: "",
    description: "",
    currency: "",
    timezone: "",
    email: "shop@gmail.com",
    phone: "(404) 555-0120",
    website: "https://www.myshop.com",
    streetAddress: "123 main road",
    state: "NY",
    zipCode: "10001",
    country: "",
  });

  const [logoUrl, setLogoUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size must be less than 2MB");
      return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    setIsUploading(true);
    const uploadToast = toast.loading("Uploading image...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (res.ok && json.secure_url) {
        setLogoUrl(json.secure_url);
        toast.success("Logo uploaded successfully!", { id: uploadToast });
      } else {
        throw new Error(json.error || "Upload failed");
      }
    } catch (err) {
      console.error("Error uploading:", err);
      toast.error("Image upload failed. Please try again.", {
        id: uploadToast,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.shopName.trim()) {
      toast.error("Shop name is required");
      return;
    }
    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }
    if (!formData.currency) {
      toast.error("Please select a currency");
      return;
    }
    if (!formData.timezone) {
      toast.error("Please select a timezone");
      return;
    }
    if (!formData.country) {
      toast.error("Please select a country");
      return;
    }

    const submitToast = toast.loading("Creating shop...");

    try {
      // Here you would typically send the form data to your backend
      console.log("Form data:", { ...formData, logoUrl });
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Shop created successfully!", { id: submitToast });
    } catch (error) {
      toast.error("Failed to create shop. Please try again.", {
        id: submitToast,
      });
    }
  };

  const handleCancel = () => {
    toast(
      (t) => (
        <div className="flex flex-col space-y-2 py-6">
          <p>Are you sure you want to cancel?</p>
          <p className="text-sm text-gray-500">All changes will be lost</p>
          <div className="flex justify-end space-x-2 mt-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 text-sm rounded border border-gray-300 hover:bg-gray-100"
            >
              No, keep editing
            </button>
            <button
              onClick={() => {
                // Reset form
                setFormData({
                  shopName: "",
                  category: "",
                  description: "",
                  currency: "",
                  timezone: "",
                  email: "shop@gmail.com",
                  phone: "(404) 555-0120",
                  website: "https://www.myshop.com",
                  streetAddress: "123 main road",
                  state: "NY",
                  zipCode: "10001",
                  country: "",
                });
                setLogoUrl("");
                toast.dismiss(t.id);
                toast.success("Form reset successfully");
              }}
              className="px-3 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600"
            >
              Yes, cancel
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity, // Keep open until user responds
      }
    );
  };

  return (
    <div className="w-full mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="space-y-6">
        <ShopInfoSection
          formData={formData}
          handleInputChange={handleInputChange}
          logoUrl={logoUrl}
          handleImageUpload={handleImageUpload}
          isUploading={isUploading}
        />

        <OperationalSettingsSection
          formData={formData}
          handleInputChange={handleInputChange}
        />

        <ContactInfoSection
          formData={formData}
          handleInputChange={handleInputChange}
        />

        <BusinessAddressSection
          formData={formData}
          handleInputChange={handleInputChange}
        />

        <FormActions onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </div>
  );
}
