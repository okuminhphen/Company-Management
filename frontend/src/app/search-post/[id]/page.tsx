"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { POSTS_FAKE_DATA } from "@/config/constants";
import { useParams } from "next/navigation";

const POSTS_PER_PAGE = 10;

// Fake data
const posts = POSTS_FAKE_DATA;

const DashboardPage = () => {
  const params = useParams();
  const id = params?.id;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const startIdx = (currentPage - 1) * POSTS_PER_PAGE;
  const endIdx = startIdx + POSTS_PER_PAGE;
  const currentPosts = posts.slice(startIdx, endIdx);

  return (
    <div className="container min-h-screen max-w-full flex flex-col">
      <div className="font-bold px-2 py-2">
        <span>Search:Topic {id}</span>
      </div>
      <div className="flex-1 p-0">
        <div className="flex h-full gap-6 mx-4 my-4">
          {/* Left content: 7/10 */}
          <div className="flex-1 basis-0 md:basis-8/10 bg-white">
            <div className="bg-white shadow mb-6 flex flex-col gap-0">
              {currentPosts.map((post, idx) => (
                <div
                  key={startIdx + idx}
                  className={`text-gray-700 flex justify-between items-center gap-4 px-2 py-1 border border-slate-500${
                    idx === currentPosts.length - 1 ? " rounded-b" : ""
                  }`}
                >
                  <div className="font-medium text-gray-900">
                    <div>{post.title}</div>
                    <div>{post.desc}</div>
                  </div>
                  <ul className="flex gap-4 text-gray-700 items-center pl-0 list-none m-0 mr-50">
                    <li>
                      <Image
                        className="rounded-full mx-auto"
                        src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                        alt="image description"
                        width={50}
                        height={100}
                      />
                    </li>
                    <li>
                      <div>comment</div>
                      <div>{post.comment}</div>
                    </li>
                    <li>
                      <Image
                        className="rounded-full mx-auto"
                        src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                        alt="image description"
                        width={50}
                        height={100}
                      />
                    </li>
                    <li>
                      <div>post 1</div>
                      <div>{post.date}</div>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          goToPage(currentPage - 1);
                        }}
                        aria-disabled={currentPage === 1}
                      />
                    </PaginationItem>

                    {currentPage > 2 && (
                      <>
                        <PaginationItem>
                          <PaginationLink
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              goToPage(1);
                            }}
                          >
                            1
                          </PaginationLink>
                        </PaginationItem>
                        {currentPage > 3 && <PaginationEllipsis />}
                      </>
                    )}

                    {[-1, 0, 1].map((offset) => {
                      const page = currentPage + offset;
                      if (page < 1 || page > totalPages) return null;
                      return (
                        <PaginationItem key={page}>
                          <PaginationLink
                            href="#"
                            isActive={page === currentPage}
                            onClick={(e) => {
                              e.preventDefault();
                              goToPage(page);
                            }}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    })}

                    {currentPage < totalPages - 1 && (
                      <div>
                        {currentPage < totalPages - 2 && <PaginationEllipsis />}
                        <PaginationItem>
                          <PaginationLink
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              goToPage(totalPages);
                            }}
                          >
                            {totalPages}
                          </PaginationLink>
                        </PaginationItem>
                      </div>
                    )}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          goToPage(currentPage + 1);
                        }}
                        aria-disabled={currentPage === totalPages}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </div>

          <div className="flex-1 basis-0 md:basis-2/10 bg-white border-l-2 border-gray-300 pl-4">
            <h2 className="text-xl font-semibold mb-4">LASTEST POSTS</h2>
            <ul className="list-none flex flex-col gap-4">
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
              <li className="mb-4">
                <h3>Post 1</h3>
                <div>Post 1 desc(cut 2 lines)</div>
                <div>11/11/2011</div>
                <Image
                  className="rounded-full"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
              </li>
            </ul>
            <h2 className="text-xl font-semibold mt-4">TOP USERS</h2>
            <ul>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
              <li className="flex justify-start">
                <Image
                  className="rounded-full mr-5"
                  src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                  alt="image description"
                  width={50}
                  height={100}
                />
                <div className="">
                  <div className="">Member 03</div>
                  <div className="">45</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
