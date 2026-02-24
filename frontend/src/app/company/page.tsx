"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { useCompanies } from "@/hooks/companyHooks/useCompanyQuery";
import { Company as CompanyType } from "@/lib/types/types";
import { useDeleteCompany } from "@/hooks/companyHooks/useCompanyMutation";

const Company = () => {
  const deleteCompanyMutation = useDeleteCompany();
  //pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const { data: companyData, isLoading } = useCompanies(
    currentPage,
    rowsPerPage
  );

  const totalPages = companyData?.totalPages || 1;

  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  const [sortStatus, setSortStatus] = useState<"asc" | "desc" | null>(null);
  //sort memo
  const sortedCompanies = useMemo(() => {
    const companies = companyData?.data || [];
    return sortStatus
      ? [...companies].sort((a, b) =>
          sortStatus === "asc" ? a.status - b.status : b.status - a.status
        )
      : companies;
  }, [companyData, sortStatus]);

  const paginatedCompanies = sortedCompanies;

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
  const handleDelete = async (id: number) => {
    deleteCompanyMutation.mutate(id, {
      onSuccess: () => {
        setOpenDropdownId(null);
        toast.success("Delete successful");
        console.log("Company deleted successfully");
      },
      onError: (error) => {
        setOpenDropdownId(null);
        toast.error("Failed to delete");
        console.error("Failed to delete company", error);
      },
    });
  };
  const handleCancel = () => {
    setOpenDropdownId(null);
  };
  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Company management</h1>
        <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
          <Link href="/company/add">New Company</Link>
        </Button>
      </div>
      <div className="border border-gray-200 mt-4 mx-5 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="bg-gray-50">
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <span className="mx-1 font-bold">Company account</span>
                </div>
              </TableHead>
              <TableHead className="bg-gray-50">
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="mx-1 font-bold">Company name</span>
                </div>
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
                      d="M6.59998 0.399994L13.1993 1.34333L14.142 7.94333L8.01398 14.0713C7.88896 14.1963 7.71942 14.2665 7.54265 14.2665C7.36587 14.2665 7.19633 14.1963 7.07131 14.0713L0.471314 7.47133C0.346333 7.34631 0.276123 7.17677 0.276123 6.99999C0.276123 6.82322 0.346333 6.65368 0.471314 6.52866L6.59998 0.399994ZM8.48531 6.05733C8.60915 6.18112 8.75616 6.27931 8.91794 6.34629C9.07972 6.41327 9.25312 6.44773 9.42822 6.4477C9.60332 6.44766 9.7767 6.41315 9.93846 6.34611C10.1002 6.27907 10.2472 6.18083 10.371 6.05699C10.4948 5.93316 10.593 5.78615 10.6599 5.62437C10.7269 5.46258 10.7614 5.28919 10.7613 5.11409C10.7613 4.93899 10.7268 4.76561 10.6598 4.60385C10.5927 4.44209 10.4945 4.29512 10.3706 4.17133C10.2468 4.04753 10.0998 3.94935 9.93802 3.88237C9.77624 3.81539 9.60285 3.78093 9.42774 3.78096C9.07411 3.78102 8.73499 3.92156 8.48498 4.17166C8.23497 4.42176 8.09455 4.76093 8.09461 5.11456C8.09468 5.46819 8.23521 5.80732 8.48531 6.05733Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="mx-1 font-bold">Number of users</span>
                </div>
              </TableHead>
              <TableHead className="bg-gray-50"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedCompanies.map((company: CompanyType) => (
              <TableRow key={company.id}>
                <TableCell className="flex font-medium">
                  <div className="mr-3">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <div className="font-medium text-lg">{company.name}</div>
                    <div className="text-gray-400">{company.address}</div>
                  </div>
                </TableCell>
                <TableCell>{company.name}</TableCell>
                <TableCell>
                  <Badge
                    className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${
                      company.status === true
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {company.status === true ? "active" : "inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span>{company.max_users}</span>
                </TableCell>
                <TableCell>
                  <DropdownMenu
                    open={openDropdownId === company.id}
                    onOpenChange={(open) => {
                      if (open) {
                        setOpenDropdownId(company.id);
                      } else {
                        setOpenDropdownId(null);
                      }
                    }}
                  >
                    <DropdownMenuTrigger>
                      <span className="text-3xl">...</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem asChild>
                        <Link href={`/company/edit/${company.id}`}>Edit</Link>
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
                            <AlertDialogTitle>Delete company!</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure to delete this company?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(company.id)}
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

      <div></div>
    </div>
  );
};

export default Company;
