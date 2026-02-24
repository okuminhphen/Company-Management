"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import React from "react";

const capitalize = (s: string): string =>
  s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
interface BreadcrumbItem {
  name: string;
  href: string;
}

const Breadcrumbs: React.FC = () => {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const breadcrumbItems: BreadcrumbItem[] = [
    { name: "Home", href: "/" },
    ...segments.map((seg, index) => ({
      name: capitalize(decodeURIComponent(seg)),
      href: "/" + segments.slice(0, index + 1).join("/"),
    })),
  ];

  return (
    <nav
      className="text-sm text-gray-600 mb-4 bg-gray-200"
      aria-label="Breadcrumb"
    >
      <ol className="list-reset flex">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          return (
            <li key={item.href} className="flex items-center">
              {isLast ? (
                <span className="text-gray-500 capitalize">{item.name}</span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-blue-600 font-medium capitalize"
                >
                  {item.name}
                </Link>
              )}
              {!isLast && <span className="mx-2 text-gray-400">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
