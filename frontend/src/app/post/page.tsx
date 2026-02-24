"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { toast } from "react-toastify";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { usePosts } from "@/hooks/postHooks/usePostQuery";
import { Post as PostType } from "@/lib/types/types";

const Post = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const { data: postData, isLoading } = usePosts(currentPage, rowsPerPage);

  const totalPages = postData?.totalPages || 1;

  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  const [sortStatus, setSortStatus] = useState<"asc" | "desc" | null>(null);
  console.log(postData);
  console.log(postData?.data?.postTag);
  const sortedPosts = useMemo(() => {
    const posts = postData?.data || [];
    return sortStatus
      ? [...posts].sort((a, b) =>
          sortStatus === "asc" ? a.status - b.status : b.status - a.status
        )
      : posts;
  }, [postData, sortStatus]);

  const paginatedPosts = sortedPosts;

  //go to page
  const goToPage = (page: number) =>
    page >= 1 &&
    page <= totalPages &&
    (console.log(paginatedPosts), setCurrentPage(page));

  //select change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  // handle delete
  const handleDelete = async () => {
    // handle logic
    setOpenDropdownId(null); // turn off dropdown
    toast.success("Delete successful");
  };
  const handleCancel = () => {
    setOpenDropdownId(null); // turn off dropdown
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Post management</h1>
        <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
          <Link href="/post/add">New Post</Link>
        </Button>
      </div>
      <div className="border border-gray-200 mt-4 mx-5 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="bg-gray-50">
                <span className="mx-1 font-bold">Title</span>
              </TableHead>
              <TableHead className="bg-gray-50">
                <span className="mx-1 font-bold">Author(for admin)</span>
              </TableHead>
              {/* sort status */}
              <TableHead className="bg-gray-50">
                <div
                  className="flex items-center space-x-1 cursor-pointer select-none"
                  onClick={() =>
                    setSortStatus(sortStatus === "asc" ? "desc" : "asc")
                  }
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="mx-1 font-bold">STATUS</span>

                  {sortStatus && (
                    <svg
                      className="w-3 h-3 ml-1"
                      fill="none"
                      viewBox="0 0 20 20"
                      stroke="currentColor"
                    >
                      {sortStatus === "asc" ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="size-4"
                        >
                          <path
                            fillRule="evenodd"
                            d="M11.47 2.47a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06l-6.22-6.22V21a.75.75 0 0 1-1.5 0V4.81l-6.22 6.22a.75.75 0 1 1-1.06-1.06l7.5-7.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="size-6"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </svg>
                  )}
                </div>
              </TableHead>
              <TableHead className="bg-gray-50">
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6 mt-2"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.59974 1.39999L14.1991 2.34333L15.1417 8.94333L9.01374 15.0713C8.88872 15.1963 8.71918 15.2665 8.5424 15.2665C8.36563 15.2665 8.19609 15.1963 8.07107 15.0713L1.47107 8.47133C1.34609 8.34631 1.27588 8.17677 1.27588 7.99999C1.27588 7.82322 1.34609 7.65368 1.47107 7.52866L7.59974 1.39999ZM9.48507 7.05733C9.60891 7.18112 9.75591 7.27931 9.9177 7.34629C10.0795 7.41327 10.2529 7.44773 10.428 7.4477C10.6031 7.44766 10.7765 7.41315 10.9382 7.34611C11.1 7.27907 11.2469 7.18083 11.3707 7.05699C11.4945 6.93316 11.5927 6.78615 11.6597 6.62437C11.7267 6.46258 11.7611 6.28919 11.7611 6.11409C11.7611 5.93899 11.7266 5.76561 11.6595 5.60385C11.5925 5.44209 11.4942 5.29512 11.3704 5.17133C11.2466 5.04753 11.0996 4.94935 10.9378 4.88237C10.776 4.81539 10.6026 4.78093 10.4275 4.78096C10.0739 4.78102 9.73475 4.92156 9.48474 5.17166C9.23473 5.42176 9.09431 5.76093 9.09437 6.11456C9.09443 6.46819 9.23497 6.80732 9.48507 7.05733Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="mx-1 font-bold">Tags</span>
                </div>
              </TableHead>
              <TableHead className="bg-gray-50"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedPosts?.slice(0, rowsPerPage).map((post: PostType) => (
              <TableRow key={post.id}>
                <TableCell className="flex font-medium">
                  <div>
                    <div className="font-medium text-lg">{post.title}</div>
                  </div>
                </TableCell>
                <TableCell>{post.user.full_name}</TableCell>
                <TableCell>
                  <Badge
                    className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${
                      post.status
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {post.status ? "Resolve" : "Not resolve"}
                  </Badge>
                </TableCell>
                <TableCell>
                  {post.postTags.map((pt) => (
                    <Badge
                      key={pt.tag.id}
                      className="px-2 py-1 text-xs rounded-full font-semibold bg-pink-100 text-pink-600"
                    >
                      {pt.tag.name}
                    </Badge>
                  ))}
                </TableCell>
                <TableCell>
                  <DropdownMenu
                    open={openDropdownId === post.id}
                    onOpenChange={(open) =>
                      setOpenDropdownId(open ? post.id : null)
                    }
                  >
                    <DropdownMenuTrigger>
                      <span className="text-3xl">...</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem asChild>
                        <Link href={`/post/edit/${post.slug}`}>Edit</Link>
                      </DropdownMenuItem>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <DropdownMenuItem
                            onSelect={(e) => e.preventDefault()}
                          >
                            Delete
                          </DropdownMenuItem>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete post!</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure to delete this post?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction onClick={handleDelete}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter className="bg-gray-50">
            <TableRow>
              <TableCell colSpan={6}>
                <div className="flex justify-between items-center py-4 px-6">
                  {/* left */}
                  <div className="flex">
                    <span className="mr-2 mt-2">Show rows per page</span>
                    <div className="space-x-4">
                      <Select
                        value={rowsPerPage.toString()}
                        onValueChange={handleRowsPerPageChange}
                      >
                        <SelectTrigger className="w-[100px]">
                          <SelectValue placeholder={rowsPerPage.toString()} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10</SelectItem>
                          <SelectItem value="9">9</SelectItem>
                          <SelectItem value="8">8</SelectItem>
                          <SelectItem value="7">7</SelectItem>
                          <SelectItem value="6">6</SelectItem>
                          <SelectItem value="5">5</SelectItem>
                          <SelectItem value="4">4</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="1">1</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/** if total pages = 1, will hide the pagination */}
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
                            />
                          </PaginationItem>

                          {currentPage > 2 && (
                            <>
                              <PaginationItem>
                                <PaginationLink
                                  href="#"
                                  onClick={() => goToPage(1)}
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
                              {currentPage < totalPages - 2 && (
                                <PaginationEllipsis />
                              )}
                              <PaginationItem>
                                <PaginationLink
                                  href="#"
                                  onClick={() => goToPage(totalPages)}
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
                            />
                          </PaginationItem>
                        </PaginationContent>
                      </Pagination>
                    </div>
                  )}
                </div>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>

      <div></div>
    </div>
  );
};

export default Post;
