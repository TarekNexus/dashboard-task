import Image from "next/image";

import { CirclePlus, CircleX, ImageIcon, Repeat2Icon } from "lucide-react";

export const ImageUploader = () => (
  <div className="">
    <label className="block font-medium mb-2">Product Image</label>
    <div className="border rounded-md p-4 pt-6 lg:pt-10 xl:pt-20">
      <div className="flex justify-center ">
        <div className="relative w-40 h-40 border">
          <Image
            src="/default_product.jpg"
            // src={imageUrl || "/default_product.jpg"}
            alt="Preview"
            fill
            className="object-cover rounded-md"
          />
        </div>
      </div>

      <div className="flex justify-between ">
        <button className="px-3 py-1 border rounded-md text-sm flex items-center gap-2">
          <ImageIcon /> Browse
        </button>
        <button className="px-3 py-1 border rounded-md text-sm flex items-center gap-2">
          <Repeat2Icon /> Replace
        </button>
      </div>
    </div>
    {/* small image */}
    <div className="mt-4 flex gap-2">
      <div className="relative w-20 h-20 border ">
        <Image
          src="/default_product.jpg"
          // src={imageUrl || "/default_product.jpg"}
          alt="thumb"
          fill
          className="object-cover rounded"
        />
        <CircleX className="absolute text-black/50 top-1 right-1" />
      </div>
      <div className="relative w-20 h-20 border">
        <Image
          src="/default_product.jpg"
          // src={imageUrl || "/default_product.jpg"}
          alt="side"
          fill
          className="object-cover rounded"
        />
        <CircleX className="absolute text-black/50 top-1 right-1" />
      </div>
      <div
        className="w-40 h-20 border-dashed border-2 border-gray-300 rounded flex flex-col
      items-center justify-center text-sm "
      >
        <CirclePlus className="bg-black text-white rounded-full" />
        Add Image
      </div>
    </div>
  </div>
);
