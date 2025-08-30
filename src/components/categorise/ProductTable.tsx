"use client";

import Image from "next/image";
import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

interface Product {
  id: number;
  name: string;
  image: string;
  createdDate: string;
  order: number;
}

export default function ProductTable({ products, onAction, }: {
  products: Product[]; onAction: (action: string, id: number) => void;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[650px]">
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 px-2 py-1 text-xs sm:text-sm">No.</TableHead>
            <TableHead className="px-2 py-1 text-xs sm:text-sm">Product</TableHead>
            <TableHead className="px-2 py-1 text-xs sm:text-sm">Created Date</TableHead>
            <TableHead className="px-2 py-1 text-xs sm:text-sm">Order</TableHead>
            <TableHead className="w-20 px-2 py-1 text-center text-xs sm:text-sm">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product, index) => (
            <TableRow key={product.id} className="hover:bg-gray-50">
              <TableCell className="px-2 py-1">
                <Checkbox value={product.id} aria-label={`Select ${product.name}`} />
              </TableCell>
              <TableCell className="px-2 py-1 text-xs sm:text-sm">{index + 1}</TableCell>
              <TableCell className="px-2 py-1">
                <div className="flex items-center gap-3">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="rounded-md object-cover"
                      priority={false}
                    />
                  ) : (
                    <div className="h-10 w-10 bg-gray-200 rounded-md" />
                  )}
                  <span className="font-medium text-sm truncate">{product.name}</span>
                </div>
              </TableCell>
              <TableCell className="px-2 py-1 text-sm whitespace-nowrap">
                {product.createdDate}
              </TableCell>
              <TableCell className="px-2 py-1 text-sm">{product.order}</TableCell>
              <TableCell className="px-2 py-1">
                <div className="flex justify-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => onAction("edit", product.id)}
                    aria-label={`Edit ${product.name}`}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => onAction("delete", product.id)}
                    aria-label={`Delete ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
