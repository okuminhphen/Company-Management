"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import "flowbite";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleClickLogout = () => {
    const win = window as Window & {
      google?: {
        accounts?: {
          id?: {
            disableAutoSelect: () => void;
          };
        };
      };
    };

    win.google?.accounts?.id?.disableAutoSelect();

    setTimeout(() => {
      router.push("/login");
    }, 1000);
  };

  const handleClickSetting = () => {
    router.push("/account");
  };

  return (
    <div>
      <nav
        className="relative flex w-full flex-nowrap items-center justify-between 
          bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
          dark:bg-gradient-to-r dark:from-gray-800 dark:via-gray-900 dark:to-gray-700
          py-2 text-white shadow-dark-mild hover:text-neutral-200 focus:text-neutral-200
          dark:bg-neutral-700 lg:flex-wrap lg:justify-start lg:py-4"
        data-twe-navbar-ref
      >
        <div className="flex w-full flex-wrap items-center justify-between px-3">
          <div className="ms-2">
            <Link className="text-xl text-white font-bold" href="/dashboard">
              Dashboard
            </Link>
          </div>

          {/* Hamburger button for mobile view */}
          <Button
            className="block border-0 bg-transparent px-2 text-black/50 hover:no-underline hover:shadow-none focus:no-underline focus:shadow-none focus:outline-none focus:ring-0 dark:text-neutral-200 lg:hidden"
            type="button"
            data-twe-collapse-init
            data-twe-target="#navbarSupportedContent2"
            aria-controls="navbarSupportedContent2"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="[&>svg]:w-7 [&>svg]:stroke-black/50 dark:[&>svg]:stroke-neutral-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
                />
              </svg>
            </span>
          </Button>

          {/* Collapsible navbar container */}
          <div
            className="!visible mt-2 hidden flex-grow basis-full items-center lg:mt-0 lg:!flex lg:basis-auto ml-4"
            id="navbarSupportedContent2"
            data-twe-collapse-item
          >
            <div className="flex flex-grow items-center justify-between ml-4">
              <ul
                className="flex flex-col lg:flex-row w-full justify-start items-center gap-4 lg:gap-3"
                data-twe-navbar-nav-ref
              >
                <li data-twe-nav-item-ref>
                  <Link
                    className="text-white font-semibold transition duration-200 hover:text-gray-200 lg:px-2"
                    href="/user"
                    data-twe-nav-link-ref
                  >
                    User
                  </Link>
                </li>
                <li data-twe-nav-item-ref>
                  <Link
                    className="text-white font-semibold transition duration-200 hover:text-gray-200 lg:px-2"
                    href="/company"
                    data-twe-nav-link-ref
                  >
                    Company
                  </Link>
                </li>
                <li data-twe-nav-item-ref>
                  <Link
                    className="text-white font-semibold transition duration-200 hover:text-gray-200 lg:px-2"
                    href="/topic"
                    data-twe-nav-link-ref
                  >
                    Topic
                  </Link>
                </li>
                <li data-twe-nav-item-ref>
                  <Link
                    className="text-white font-semibold transition duration-200 hover:text-gray-200 lg:px-2"
                    href="/tag"
                    data-twe-nav-link-ref
                  >
                    Tag
                  </Link>
                </li>
                <li data-twe-nav-item-ref>
                  <Link
                    className="text-white font-semibold transition duration-200 hover:text-gray-200 lg:px-2"
                    href="/post"
                    data-twe-nav-link-ref
                  >
                    Post
                  </Link>
                </li>
              </ul>
              <form className="flex items-center max-w-sm ms-6">
                <label htmlFor="simple-search" className="sr-only">
                  Search
                </label>
                <div className="relative w-full">
                  <Input
                    type="text"
                    id="simple-search"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Search..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="p-2.5 ms-2 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  <svg
                    className="w-4 h-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                  </svg>
                  <span className="sr-only">Search</span>
                </button>
              </form>
            </div>
            <div className="relative" ref={dropdownRef}>
              <Image
                className="rounded-full  ml-4 cursor-pointer"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                alt="avatar"
                width={50}
                height={10}
                onClick={() => setOpen((prev) => !prev)}
              />
              {open && (
                <div className="absolute left-0 ml-[-100px] mt-2 w-40 bg-white border rounded shadow-lg z-50">
                  <ul>
                    <li>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-black"
                        onClick={handleClickSetting}
                      >
                        Settings
                      </button>
                    </li>
                    <li>
                      <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-black"
                        onClick={handleClickLogout}
                      >
                        Log out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
