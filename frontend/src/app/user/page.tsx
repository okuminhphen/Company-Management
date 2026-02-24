"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useUsers } from "@/hooks/userHooks/useUserQuery";
import { User as UserType } from "@/lib/types/types";
import { ROLE_OPTIONS } from "@/config/constants";
import {
  useDeleteUser,
  useDeleteManyUsers,
} from "@/hooks/userHooks/useUserMutation";

const User = () => {
  const deleteUser = useDeleteUser();
  const deleteManyUsers = useDeleteManyUsers();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const { data: userData, isLoading } = useUsers(currentPage, rowsPerPage);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const users: UserType[] = userData?.data;
  const totalPages = userData?.totalPages || 1;
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const [sortStatus, setSortStatus] = useState<"asc" | "desc" | null>(null);

  const allSelected =
    users?.length > 0 && selectedUsers.length === users.length;

  const sortedUsers = useMemo(() => {
    return sortStatus
      ? [...users].sort((a, b) =>
          sortStatus === "asc" ? +a.status - +b.status : +b.status - +a.status
        )
      : users;
  }, [users, sortStatus]);
  const paginatedUsers = sortedUsers;

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handleCheckboxChange = (userId: number) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = users.map((userId) => userId.id);
      setSelectedUsers(allIds);
    } else {
      setSelectedUsers([]);
    }
  };

  const handleDelete = async (userId: number) => {
    // handle logic
    setOpenDropdownId(null);
    const isBulkDelete =
      selectedUsers.length > 1 && selectedUsers.includes(userId);

    if (isBulkDelete) {
      deleteManyUsers.mutate(selectedUsers, {
        onSuccess: () => {
          toast.success("Deleted selected users successfully");
          setSelectedUsers([]);
        },
        onError: () => {
          toast.error("Failed to delete selected users");
        },
      });
    } else {
      deleteUser.mutate(userId, {
        onSuccess: () => {
          toast.success("Topic deleted successfully");
          setSelectedUsers((prev) => prev.filter((id) => id !== userId));
          setOpenDropdownId(null);
        },
        onError: () => {
          toast.error("Failed to delete user");
          setOpenDropdownId(null);
        },
      });
    }
  };
  const handleCancel = () => {
    setOpenDropdownId(null);
  };

  const getRoleLabel = (roleValue: string) => {
    const role = ROLE_OPTIONS.find((r) => r.value === roleValue);
    return role ? role.label : roleValue;
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">User management</h1>
        <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
          <Link href="/user/add">New User</Link>
        </Button>
      </div>
      <div className="border border-gray-200 mt-4 mx-5 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="bg-gray-50">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={handleSelectAll}
                />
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
                      d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                      clipRule="evenodd"
                    />
                  </svg>

                  <span className="mx-1 font-bold">NAME</span>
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
                  <span className="mx-1 font-bold">DOB</span>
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
                    className="size-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="mx-1 font-bold">ROLE</span>
                </div>
              </TableHead>
              <TableHead className="bg-gray-50"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedUsers?.slice(0, rowsPerPage).map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedUsers.includes(user.id)}
                    onCheckedChange={() => handleCheckboxChange(user.id)}
                  />
                </TableCell>
                <TableCell className="flex font-medium">
                  <div className="mr-3">
                    <Avatar>
                      <AvatarImage
                        src={user.avatar ?? "https://github.com/shadcn.png"}
                      />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <div className="font-medium text-lg">{user.full_name}</div>
                    <div className="text-gray-400">{user.email}</div>
                  </div>
                </TableCell>
                <TableCell>{user.dob}</TableCell>
                <TableCell>
                  <Badge
                    className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${
                      user.status
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {user.status ? "active" : "inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    className={`px-2 py-1 text-xs rounded-full font-semibold ${
                      user.role === "admin"
                        ? "bg-pink-100 text-pink-600"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {getRoleLabel(user.role)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu
                    open={openDropdownId === user.id}
                    onOpenChange={(open) =>
                      setOpenDropdownId(open ? user.id : null)
                    }
                  >
                    <DropdownMenuTrigger>
                      <span className="text-3xl">...</span>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem asChild>
                        <Link href={`/user/edit/${user.slug}`}>Edit</Link>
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
                            <AlertDialogTitle>Delete user!</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure to delete{" "}
                              {selectedUsers.length <= 1
                                ? "this user"
                                : `these ${selectedUsers.length} users`}
                              ?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleCancel}>
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(user.id)}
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

export default User;
