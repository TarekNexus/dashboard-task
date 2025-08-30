/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useState, useEffect, Fragment } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  CircleChevronUp,
  CircleChevronDown,
  ChevronDown,
  Search,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Picked"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

type Order = {
  order_id: string;
  created: string;
  customer: string;
  total: number;
  profit: number;
  profit_percent: number;
  status: OrderStatus;
};
const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Picked",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const OrderPage = () => {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<OrderStatus>("Pending");
  const [currentOrders, setCurrentOrders] = useState<Order[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [ordersByStatus, setOrdersByStatus] = useState<
    Record<OrderStatus, Order[]>
  >({
    Pending: [],
    Confirmed: [],
    Processing: [],
    Picked: [],
    Shipped: [],
    Delivered: [],
    Cancelled: [],
  });
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/data/orders.json");
        const data: Order[] = await res.json();
        const grouped: Record<OrderStatus, Order[]> = {
          Pending: [],
          Confirmed: [],
          Processing: [],
          Picked: [],
          Shipped: [],
          Delivered: [],
          Cancelled: [],
        };
        data.forEach((order) => {
          grouped[order.status].push(order);
        });
        setOrdersByStatus(grouped);
        setCurrentOrders(grouped["Pending"]);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    const currentStatus = Object.keys(ordersByStatus).find((status) =>
      ordersByStatus[status as OrderStatus].some((o) => o.order_id === orderId)
    ) as OrderStatus;
    if (!currentStatus || newStatus === currentStatus) return;
    const updatedOrder = ordersByStatus[currentStatus].find(
      (o) => o.order_id === orderId
    );
    if (!updatedOrder) return;
    const newOrder = { ...updatedOrder, status: newStatus };
    const updatedOrdersByStatus = {
      ...ordersByStatus,
      [currentStatus]: ordersByStatus[currentStatus].filter(
        (o) => o.order_id !== orderId
      ),
      [newStatus]: [newOrder, ...ordersByStatus[newStatus]],
    };
    setOrdersByStatus(updatedOrdersByStatus);
    setActiveTab(newStatus);
    setCurrentOrders(updatedOrdersByStatus[newStatus]);
    setExpandedOrder(null);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pt-6">
        <div className="relative w-full sm:w-1/3 bg-white">
          <input
            type="text"
            placeholder="Search by order id"
            className="w-full rounded-md px-4 py-2 text-sm"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
          />
        </div>
        <button className="rounded-md bg-white text-gray-500 px-3 py-2 text-sm flex items-center gap-1 shadow-sm hover:bg-gray-100">
          Filter by date range
          <ChevronDown size={16} />
        </button>
      </div>
      <Tabs.Root
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as OrderStatus)}
      >
        <Tabs.List className="flex overflow-x-auto">
          {ORDER_STATUSES.map((status) => (
            <Tabs.Trigger
              key={status}
              value={status}
              className="flex-1 h-[45px]  px-4 bg-white text-sm text-center hover:text-violet11 data-[state=active]:text-violet11 data-[state=active]:border-b-2 data-[state=active]:border-violet-500"
              onClick={() => setCurrentOrders(ordersByStatus[status])}
            >
              {status}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {ORDER_STATUSES.map((status) => (
          <Tabs.Content
            key={status}
            value={status}
            className="grow bg-white p-5 rounded-b-md"
          >
            <div className="overflow-x-auto">
              <Table className="min-w-[678px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-400">ORDER ID</TableHead>
                    <TableHead className="text-gray-400">CREATED</TableHead>
                    <TableHead className="text-gray-400">CUSTOMER</TableHead>
                    <TableHead className="text-gray-400">TOTAL</TableHead>
                    <TableHead className="text-gray-400">PROFIT</TableHead>
                    <TableHead className="text-gray-400">STATUS</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(ordersByStatus[status] || [])
                    .filter((item) =>
                      item.order_id
                        .toLowerCase()
                        .includes(searchValue.toLowerCase())
                    )
                    .map((item) => (
                      <Fragment key={item.order_id}>
                        <TableRow>
                          <TableCell className="font-medium">
                            {item.order_id}
                          </TableCell>
                          <TableCell>{item.created}</TableCell>
                          <TableCell>{item.customer}</TableCell>
                          <TableCell>৳{item.total}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span>৳{item.profit}</span>
                              <span className="bg-green-100 text-green-800 px-2 py-0.5 text-xs rounded-md font-semibold">
                                {item.profit_percent}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button
                                  className={`flex items-center gap-1 text-xs px-2 py-1 rounded-md
                                    ${
                                      item.status === "Pending"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Confirmed"
                                        ? "bg-blue-100 text-blue-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Processing"
                                        ? "bg-purple-100 text-purple-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Picked"
                                        ? "bg-indigo-100 text-indigo-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Shipped"
                                        ? "bg-cyan-100 text-cyan-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Delivered"
                                        ? "bg-green-100 text-green-800"
                                        : ""
                                    }
                                    ${
                                      item.status === "Cancelled"
                                        ? "bg-red-100 text-red-800"
                                        : ""
                                    }`}
                                >
                                  {item.status}
                                  <ChevronDown size={12} />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                {ORDER_STATUSES.map((statusOption) => (
                                  <DropdownMenuItem
                                    key={statusOption}
                                    onSelect={() =>
                                      handleStatusChange(
                                        item.order_id,
                                        statusOption
                                      )
                                    }
                                  >
                                    {statusOption}
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                          <TableCell className="text-right">
                            <button
                              className="rounded-full border p-1 text-gray-500"
                              onClick={() =>
                                setExpandedOrder(
                                  expandedOrder === item.order_id
                                    ? null
                                    : item.order_id
                                )
                              }
                            >
                              {expandedOrder === item.order_id ? (
                                <CircleChevronUp />
                              ) : (
                                <CircleChevronDown />
                              )}
                            </button>
                          </TableCell>
                        </TableRow>

                        {expandedOrder === item.order_id && (
                          <TableRow>
                            <div className="overflow-x-auto">
                              <Table className="min-w-[800px]">
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>SKU</TableHead>
                                    <TableHead>NAME</TableHead>
                                    <TableHead>PRICE</TableHead>
                                    <TableHead>QTY</TableHead>
                                    <TableHead>DISC</TableHead>
                                    <TableHead>TOTAL</TableHead>
                                    <TableHead>PRINT</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {[1, 2].map((i) => (
                                    <TableRow key={i}>
                                      <TableCell />
                                      <TableCell>#6548</TableCell>
                                      <TableCell>Apple iPhone 13</TableCell>
                                      <TableCell>৳100000</TableCell>
                                      <TableCell>x1</TableCell>
                                      <TableCell>5%</TableCell>
                                      <TableCell>৳95,000</TableCell>
                                      <TableCell>...</TableCell>
                                    </TableRow>
                                  ))}
                                  {[
                                    { label: "Subtotal", value: "৳255,000" },
                                    { label: "Shipping", value: "৳200" },
                                    {
                                      label: "Discount",
                                      value: "৳45,000",
                                      className: "text-red-500",
                                    },
                                    { label: "Total", value: "৳257,000" },
                                  ].map((row, idx) => (
                                    <TableRow key={idx}>
                                      <TableCell colSpan={4} />
                                      <TableCell className="text-gray-500 font-semibold">
                                        {row.label}
                                      </TableCell>
                                      <TableCell />
                                      <TableCell
                                        className={row.className || ""}
                                      >
                                        {row.value}
                                      </TableCell>
                                      <TableCell />
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </TableRow>
                        )}
                      </Fragment>
                    ))}
                </TableBody>
              </Table>
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </>
  );
};

export default OrderPage;
