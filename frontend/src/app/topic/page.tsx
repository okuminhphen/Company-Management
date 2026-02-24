"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useTopics } from "@/hooks/topicHooks/useTopicQuery";
import { Topic as TopicType } from "@/lib/types/types";
import {
  useDeleteTopic,
  useDeleteManyTopics,
} from "@/hooks/topicHooks/useTopicMutation";

const TopicPage = () => {
  //pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const { data: topicData, isLoading } = useTopics(currentPage, rowsPerPage);
  const [selectedTopics, setSelectedTopics] = useState<number[]>([]);
  const topics: TopicType[] = topicData?.data;
  const allSelected =
    topics?.length > 0 && selectedTopics.length === topics.length;
  const totalPages = topicData?.totalPages || 1;
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  const paginatedTopics = topicData?.data ?? [];
  const deleteTopic = useDeleteTopic();
  const deleteManyTopics = useDeleteManyTopics();

  //go to page
  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  //select change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  // handle delete
  const handleDelete = async (topicId: number) => {
    setOpenDropdownId(null);
    const isBulkDelete =
      selectedTopics.length > 1 && selectedTopics.includes(topicId);

    if (isBulkDelete) {
      deleteManyTopics.mutate(selectedTopics, {
        onSuccess: () => {
          toast.success("Deleted selected topics successfully");
          setSelectedTopics([]);
        },
        onError: () => {
          toast.error("Failed to delete selected topics");
        },
      });
    } else {
      deleteTopic.mutate(topicId, {
        onSuccess: () => {
          toast.success("Topic deleted successfully");
          setSelectedTopics((prev) => prev.filter((id) => id !== topicId));
        },
        onError: () => {
          toast.error("Failed to delete topic");
        },
      });
    }
  };
  const handleCancel = () => {
    setOpenDropdownId(null);
  };

  const handleCheckboxChange = (topicId: number) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = topics?.map((topic) => topic.id) ?? [];
      setSelectedTopics(allIds);
    } else {
      setSelectedTopics([]);
    }
  };
  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Topic management</h1>
        <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
          <Link href="/topic/add">New Topic</Link>
        </Button>
      </div>
      <div className="border border-gray-200 mt-4 mx-5 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="w-12 bg-gray-50">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead className="bg-gray-50">
                <div className="flex items-center">
                  <svg
                    className="mr-2"
                    width="12"
                    height="15"
                    viewBox="0 0 12 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.3334 14.6667H0.666748V13.3333C0.666748 12.4493 1.01794 11.6014 1.64306 10.9763C2.26818 10.3512 3.11603 9.99999 4.00008 9.99999H8.00008C8.88414 9.99999 9.73198 10.3512 10.3571 10.9763C10.9822 11.6014 11.3334 12.4493 11.3334 13.3333V14.6667ZM6.00008 8.66666C5.47479 8.66666 4.95465 8.56319 4.46935 8.36217C3.98405 8.16116 3.54309 7.86652 3.17165 7.49508C2.80022 7.12365 2.50558 6.68269 2.30456 6.19739C2.10354 5.71209 2.00008 5.19194 2.00008 4.66666C2.00008 4.14137 2.10354 3.62123 2.30456 3.13592C2.50558 2.65062 2.80022 2.20966 3.17165 1.83823C3.54309 1.4668 3.98405 1.17216 4.46935 0.971138C4.95465 0.77012 5.47479 0.666656 6.00008 0.666656C7.06095 0.666657 8.07836 1.08808 8.82851 1.83823C9.57865 2.58837 10.0001 3.60579 10.0001 4.66666C10.0001 5.72752 9.57865 6.74494 8.82851 7.49508C8.07836 8.24523 7.06095 8.66666 6.00008 8.66666Z"
                      fill="#2D3748"
                    />
                  </svg>
                  <span className="font-bold">Topic Name</span>
                </div>
              </TableHead>
              <TableHead className="bg-gray-50">
                <div className="flex items-center">
                  <svg
                    className="mr-2"
                    width="12"
                    height="14"
                    viewBox="0 0 12 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.6667 5.66668H11.3333C11.5101 5.66668 11.6797 5.73692 11.8047 5.86194C11.9298 5.98696 12 6.15653 12 6.33334V13C12 13.1768 11.9298 13.3464 11.8047 13.4714C11.6797 13.5964 11.5101 13.6667 11.3333 13.6667H0.666667C0.489856 13.6667 0.320286 13.5964 0.195262 13.4714C0.0702379 13.3464 0 13.1768 0 13V6.33334C0 6.15653 0.0702379 5.98696 0.195262 5.86194C0.320286 5.73692 0.489856 5.66668 0.666667 5.66668H1.33333V5.00001C1.33333 4.38718 1.45404 3.78034 1.68856 3.21415C1.92308 2.64797 2.26683 2.13352 2.70017 1.70018C3.13351 1.26684 3.64796 0.923094 4.21414 0.688572C4.78033 0.45405 5.38716 0.333344 6 0.333344C6.61284 0.333344 7.21967 0.45405 7.78586 0.688572C8.35204 0.923094 8.86649 1.26684 9.29983 1.70018C9.73317 2.13352 10.0769 2.64797 10.3114 3.21415C10.546 3.78034 10.6667 4.38718 10.6667 5.00001V5.66668ZM9.33333 5.66668V5.00001C9.33333 4.11596 8.98214 3.26811 8.35702 2.64299C7.7319 2.01787 6.88406 1.66668 6 1.66668C5.11595 1.66668 4.2681 2.01787 3.64298 2.64299C3.01786 3.26811 2.66667 4.11596 2.66667 5.00001V5.66668H9.33333ZM5.33333 8.33334V11H6.66667V8.33334H5.33333Z"
                      fill="#2D3748"
                    />
                  </svg>
                  <span className="font-bold">Number of Posts</span>
                </div>
              </TableHead>
              <TableHead className="w-12 bg-gray-50"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTopics?.map((topic: TopicType) => (
              <TableRow key={topic.id}>
                <TableCell className="w-12">
                  <Checkbox
                    checked={selectedTopics.includes(topic.id)}
                    onCheckedChange={() => handleCheckboxChange(topic.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="font-medium text-lg">{topic.name}</div>
                </TableCell>
                <TableCell>
                  <span>{topic.postsCount}</span>
                </TableCell>
                <TableCell className="w-12">
                  <DropdownMenu
                    open={openDropdownId === topic.id}
                    onOpenChange={(open) =>
                      setOpenDropdownId(open ? topic.id : null)
                    }
                  >
                    <DropdownMenuTrigger>
                      <span className="text-3xl">...</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem asChild>
                        <Link href={`/topic/edit/${topic.slug}`}>Edit</Link>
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
                            <AlertDialogTitle>Delete topic!</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure to delete this topic?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(topic.id)}
                            >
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
                            <>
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
                            </>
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
    </div>
  );
};

export default TopicPage;
