"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Tag,

  Plus,
  Shield,
  X,
  Store,
  ArrowRightLeft,
  Package,
  BarChart3,
  Hash,

  HelpCircle,
  FileText,

  User,
 
  Settings,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";
import { MdPayment,MdSettings  } from "react-icons/md";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type Role = "admin" | "vendor" | "user";

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  role?: Role;
  isCollapsed: boolean;
}

export function AppSidebar({
  isOpen,
  onClose,
  role = "admin",
  isCollapsed,
}: AppSidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  // State for collapsible sections
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    shops: false,
    products: false,
    wallet: false,
    faqs: false,
    terms: false,
    coupons: false,
    settings: false,
    vendors: false,
    staff: false,
  });

  // Icon configuration
  const iconConfig = {
    size: 18,
    className: "flex-shrink-0",
    active: "text-blue-700",
    inactive: "text-gray-600",
  };

  // Memoize navigation items to prevent unnecessary re-renders
  const navigationItems = useMemo(() => ({
    shopManagement: [
      { icon: Store, label: "All Shop", href: "/all-shop" },
      { icon: Store, label: "Add New Shop", href: "/create-shop" },
   
    ],
    productManagement: [
      { icon: Package, label: "All Products", href: "/AddNewProduct" },
      { icon: Tag, label: "Brands", href: "/brand-management" },
      { icon: Hash, label: "Categories", href: "/category-management" },
  
      
    ],
  
    faqItems: [
      { icon: HelpCircle, label: "All FAQs", href: "/faqs" },
      { icon: FileText, label: "Add New FAQ", href: "/terms" },
      { icon: ArrowRightLeft, label: "Transactions", href: "/payment-transactions" },
    ],
    termsItems: [
      { icon: HelpCircle, label: "All Terms", href: "/faqs" },
      { icon: FileText, label: "Add New Terms", href: "/terms" },
      { icon: ArrowRightLeft, label: "Transactions", href: "/payment-transactions" },
    ],
  
  
    settingsItems: [
      { icon: Settings, label: "General Settings", href: "/settings" },
      { icon: MdPayment, label: "payment-settings", href: "/payment-settings" },
      { icon: MdSettings, label: "SEOPage-settings", href: "/SEOPage" },
      { icon: HelpCircle, label: "System FAQ", href: "/system-faq" },
    ],
    vendorItems: [
      { icon: Store, label: "Vendors", href: "/vendors" },
      { icon: User, label: "Customers", href: "/customers" },
    ],
    staffItems: [
      { icon: Store, label: "Vendors", href: "/vendors" },
      { icon: User, label: "Customers", href: "/customers" },
    ],
 
    orderManagement: [
      { icon: ShoppingCart, label: "Orders", href: "/order" },
      { icon: Plus, label: "Create Order", href: "/create-order" },
      
    ]
  }), []);

  // Initialize open sections based on active children
  useEffect(() => {
    const newOpenSections = { ...openSections };

    (Object.keys(navigationItems) as Array<keyof typeof navigationItems>).forEach((key) => {
      const items = navigationItems[key];
      newOpenSections[key] = items.some(item => isActive(item.href));
    });

    setOpenSections(newOpenSections);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderLink = (
    href: string,
    Icon: React.ComponentType<{ className?: string; size?: number }>,
    label: string
  ) => (
    <Link
      href={href}
      key={`link-${href}`}
      onClick={() => window.innerWidth < 768 && onClose()}
      className={cn(
        "flex items-center gap-3 rounded-md text-sm transition-all duration-200 ease-in-out",
        "px-3 py-2.5",
        isActive(href)
          ? "bg-blue-50 text-blue-700 font-medium"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
        isCollapsed ? "justify-center px-2" : "pl-4",
        "transform hover:translate-x-1 transition-transform"
      )}
    >
      <Icon
        size={iconConfig.size}
        className={cn(
          iconConfig.className,
          isActive(href) ? iconConfig.active : iconConfig.inactive,
          "transition-colors duration-200"
        )}
      />
      {!isCollapsed && (
        <span className="truncate transition-opacity duration-200">
          {label}
        </span>
      )}
    </Link>
  );

  const renderCollapsible = (
    Icon: React.ComponentType<{ className?: string; size?: number }>,
    label: string,
    items: {
      icon: React.ComponentType<{ className?: string; size?: number }>;
      label: string;
      href: string;
    }[],
    sectionKey: string
  ) => {
    const isAnyChildActive = items.some(item => isActive(item.href));
    const isOpen = openSections[sectionKey] || isAnyChildActive;

    return (
      <Collapsible
        key={`collapsible-${sectionKey}`}
        open={isOpen}
        onOpenChange={() => toggleSection(sectionKey)}
        className="transition-all duration-200 ease-in-out"
      >
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-between rounded-md p-0 h-auto font-normal transition-all duration-200 ease-in-out",
              "hover:bg-gray-50 px-3 py-2.5",
              isCollapsed ? "justify-center px-2" : "pl-4",
              isAnyChildActive ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:text-gray-900",
              "group"
            )}
            onClick={(e) => {
              if (isCollapsed) {
                e.preventDefault();
                toggleSection(sectionKey);
              }
            }}
          >
            <div className="flex items-center gap-3">
              <Icon
                size={iconConfig.size}
                className={cn(
                  iconConfig.className,
                  isAnyChildActive ? iconConfig.active : iconConfig.inactive,
                  "group-hover:text-blue-600 transition-colors duration-200"
                )}
              />
              {!isCollapsed && (
                <span className="truncate transition-opacity duration-200">
                  {label}
                </span>
              )}
            </div>
            {!isCollapsed && (
              <ChevronDown
                size={16}
                className={cn(
                  "transition-all duration-200",
                  isOpen ? "rotate-180" : "",
                  isAnyChildActive ? "text-blue-700" : "text-gray-500",
                  "group-hover:text-blue-600"
                )}
              />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isCollapsed ? "ml-0" : "ml-2 pl-6 border-l border-gray-200",
            "data-[state=open]:animate-collapsible-down",
            "data-[state=closed]:animate-collapsible-up"
          )}
        >
          <div className="space-y-1 mt-1">
            {items.map((item) => (
              <Link
                key={`${sectionKey}-${item.href}`}
                href={item.href}
                onClick={() => window.innerWidth < 768 && onClose()}
                className={cn(
                  "flex items-center gap-3 rounded-md text-sm font-normal transition-all duration-200 ease-in-out",
                  "px-3 py-2 hover:bg-gray-50 w-full",
                  isActive(item.href)
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-600 hover:text-gray-900",
                  isCollapsed ? "justify-center px-2" : "",
                  "transform hover:translate-x-1"
                )}
              >
                <item.icon
                  size={iconConfig.size}
                  className={cn(
                    iconConfig.className,
                    isActive(item.href) ? iconConfig.active : iconConfig.inactive,
                    "transition-colors duration-200"
                  )}
                />
                {!isCollapsed && (
                  <span className="truncate transition-opacity duration-200">
                    {item.label}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  };

  const renderSection = (
    title: string,
    items: {
      icon: React.ComponentType<{ className?: string; size?: number }>;
      label: string;
      href: string;
    }[]
  ) => (
    <div key={`section-${title}`} className="space-y-1">
      {!isCollapsed && (
        <h3 className="px-4 py-2 text-left uppercase text-xs font-semibold text-gray-400 tracking-wider transition-opacity duration-200">
          {title}
        </h3>
      )}
      <div className="space-y-1">
        {items.map((item) => renderLink(item.href, item.icon, item.label))}
      </div>
    </div>
  );

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-50 h-screen bg-white text-black ",
        "flex flex-col transition-all duration-300 ease-in-out",
        "transform",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "md:translate-x-0 md:static",
        isCollapsed ? "w-16" : "w-64",
        "overflow-hidden"
      )}
    >
      {/* Logo Section */}
      <div
        className={cn(
          "flex items-center gap-3 p-4 bg-white h-16 transition-all duration-300",
          isCollapsed ? "justify-center px-2" : "px-5",
          "shrink-0"
        )}
      >
        <Image
          src="https://res.cloudinary.com/dk0ffggfa/image/upload/v1754662720/WhatsApp_Image_2025-08-08_at_8.06.33_PM_mqsnek.jpg"
          alt="Logo"
          width={30}
          height={30}
          className="flex-shrink-0 rounded transition-transform duration-300 hover:scale-110"
        />
        {!isCollapsed && (
          <h1 className="text-lg font-bold text-black truncate transition-opacity duration-200">
            Mega Mart
          </h1>
        )}
      </div>

      {/* Mobile Close Button */}
      {!isCollapsed && (
        <div className="flex items-center justify-between p-4 md:hidden border-b">
          <h2 className="text-lg font-bold text-black">Menu</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 transition-colors duration-200 hover:rotate-90"
          >
            <X className="h-6 w-6 text-gray-400 transition-transform duration-300" />
          </button>
        </div>
      )}

      {/* Navigation Items */}
      <nav className="flex-1 p-2 overflow-y-auto space-y-4 transition-all duration-300 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        {role === "admin" && (
          <>
            {/* MAIN SECTION */}
            <div key="main-section">
              {!isCollapsed && (
                <h3 className="px-4 py-2 text-left uppercase text-xs font-semibold text-gray-400 tracking-wider transition-opacity duration-200">
                  MAIN
                </h3>
              )}
              {renderLink("/", LayoutDashboard, "Dashboard")}
            </div>

            {/* SHOP MANAGEMENT */}
            <div key="shop-management" className="space-y-2 text-center">
              {!isCollapsed && (
                <h3 className="px-4 py-2 text-left uppercase text-xs font-semibold text-gray-400 tracking-wider transition-opacity duration-200">
                  SHOP MANAGEMENT
                </h3>
              )}
              <div className="ml-1">
                {renderCollapsible(Store, "Shops", navigationItems.shopManagement, "shopManagement")}
              </div>
              {renderLink("/my-shops", ShoppingBag, "My Shops")}
           
            </div>

            {/* PRODUCT MANAGEMENT */}
            <div key="product-management" className="space-y-2 ">
              {!isCollapsed && (
                <h3 className="px-4 py-2 text-left uppercase text-xs font-semibold text-gray-400 tracking-wider transition-opacity duration-200">
                  PRODUCT MANAGEMENT
                </h3>
              )}
              {renderCollapsible(Package, "Products", navigationItems.productManagement, "productManagement")}
              {renderLink("/inventory-management", BarChart3, "Inventory")}
              {renderLink("/brand-management", Tag, "Brands")}
            </div>

    

           

            {/* ORDER MANAGEMENT */}
            {renderSection("ORDER MANAGEMENT", navigationItems.orderManagement)}

            {/* Layout/Page control */}
          

            {/* USER CONTROL */}
            <div key="user-control-section" className="space-y-2">
              {!isCollapsed && (
                <h3 className="px-4 py-2 text-left uppercase text-xs font-semibold text-gray-400 tracking-wider transition-opacity duration-200">
                  USER CONTROL
                </h3>
              )}
              {renderLink("/all-users", Users, "All users")}
              {renderLink("/admin-list", Shield, "Admin list")}
              <div className="ml-[6px]">
                {renderCollapsible(Store, "Vendors", navigationItems.vendorItems, "vendorItems")}
                {renderCollapsible(User, "Staff", navigationItems.staffItems, "staffItems")}
              </div>
            </div>

          

           
          </>
        )}
      </nav>
    </aside>
  );
}