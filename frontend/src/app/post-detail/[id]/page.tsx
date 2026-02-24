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
import { POSTS_FAKE_DATA } from "@/config/constants";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const POSTS_PER_PAGE = 10;

// Fake data
const posts = POSTS_FAKE_DATA;

const DashboardPage = () => {
  const params = useParams();
  const id = params?.id;
  const [currentPage, setCurrentPage] = useState(1);
  const [isActiveFavourite, setIsActiveFavourite] = useState(false);
  const [isActiveDoubleTick, setIsActiveDoubleTick] = useState(false);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  //const startIdx = (currentPage - 1) * POSTS_PER_PAGE;
  //const endIdx = startIdx + POSTS_PER_PAGE;
  //const currentPosts = posts.slice(startIdx, endIdx);

  const handleToggleFavourite = () => {
    setIsActiveFavourite((prev) => !prev); // toggle trạng thái
  };
  const handleToggleDoubleTick = () => {
    setIsActiveDoubleTick((prev) => !prev); // toggle trạng thái
  };
  const handleDeleteTopic = () => {
    console.log("delete");
  };

  return (
    <div className="container min-h-screen max-w-full flex flex-col">
      <div className="flex justify-between font-bold px-2 py-2">
        <span>Topic {id}</span>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="bg-white" onClick={handleDeleteTopic}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="32" height="32" fill="url(#pattern0_19_5722)" />
                <defs>
                  <pattern
                    id="pattern0_19_5722"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_19_5722"
                      transform="scale(0.0104167)"
                    />
                  </pattern>
                  <image
                    id="image0_19_5722"
                    width="96"
                    height="96"
                    preserveAspectRatio="none"
                    xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAAB7ElEQVR4nO3dsU4UURTG8e9MLDFC2LU2kcpOHsIG34JXINFOWytjiJ28B+IzDHZiIiTEltioHQvHahsLIc65fFf8/+rNmbv3n0lmdpJZCQAAAMD/JtwL+JOzzY2XUr6YMiMjXt0fj59XralatwEqNn+p5whdBqjc/KVeI3QXoMXmL/UYYXKAs82HWbGQf9X88GTSHg5VC8HfIYAZAcwIYEYAMwKYEQAAAAAAblj5A5nb/nxg6u//v+NO2IwAZgQwI4AZAcwIYEYAszvuBVx1XT31vqL1/Kk4A8wIYEYAMwKYEcCMAGYEMCOAGQHMCGBGADMCmBHAjABmBDAjgBkBzAhgRgAzApgRwIwAZgQwI4AZAcwIYEYAMwKYEcCMAGYEMCOAGQHMCGBGADMCmBHAjABmBDAjgBkBzAhgRgCzFu+K+CHp7nU/3PpdDcXzvxfOktTiDAh9LZ/ZiVT9d6sPkHlQPrMTIe1XzywPMOTwTtJF9dwOLCIu9qqHlgdY/3j8KVJvq+f65e5sPP1cPbXJVdD6sLqTGR9azHZI5cEs1p61mN0kQIzj+Xy4txXSG0mLFse4IQspX89j7WmM43mLAzT/L8lvjzceXQ6X25nxJKQHklZaH3OinymdRup9xLA3O/xy5F4QAAAAgNvlF+zLZYute4zLAAAAAElFTkSuQmCC"
                  />
                </defs>
              </svg>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Post</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure? You can&apos;t undo this action afterwards
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <div className="main-post flex bg-white border-4 border-gray-200 mx-7 mb-2">
        <div className="author border-gray-200 border-8 flex flex-col justify-center items-center gap-2 w-50">
          <Image
            className="rounded-full mx-auto"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="image description"
            width={50}
            height={100}
          />
          <span className="font-bold">Member 01(author)</span>
          <span className="text-gray-300">Company 01</span>
        </div>
        <div className="content bg-white w-full border-gray-200 border-8 flex flex-col gap-2 px-2 py-2">
          <div className="flex justify-between w-full bg-white">
            <div className="text-gray-300">11/11/2021</div>
            <div className="bg-cyan-600 text-white rounded px-1">
              Not resolve
            </div>
          </div>

          <div className="tag flex gap-2">
            <span className="bg-cyan-600 text-white rounded px-1">PHP</span>
            <span className="bg-lime-300 text-white rounded px-1">
              Javascript
            </span>
          </div>
          <div className="content-detail flex flex-col">
            <span className="font-bold">What is lorem ipsum</span>
            <span>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum. Lorem
              Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum.
            </span>
          </div>
        </div>
      </div>

      <div className="main-post flex bg-white border-4 border-gray-200 mx-7 mb-2">
        <div className=" border-gray-200 border-8 flex flex-col justify-center items-center gap-2 w-50">
          <Image
            className="rounded-full mx-auto"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="image description"
            width={50}
            height={100}
          />
          <span className="font-bold">Member 02</span>
          <span className="text-gray-300">Company 01</span>
        </div>
        <div className="content bg-white w-full border-gray-200 border-8 flex flex-col gap-2 px-2 py-2">
          <div className="flex w-full justify-between items-center bg-white">
            <div className="text-gray-300 ">11/11/2021</div>
            <div className="flex gap-2">
              <div onClick={handleToggleFavourite} className="cursor-pointer">
                {!isActiveFavourite ? (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="32" height="32" rx="5" fill="#D5D5D5" />
                    <g clip-path="url(#clip0_19_5627)">
                      <path
                        d="M19.1061 10.32C17.9461 10.32 16.8328 10.86 16.1061 11.7133C15.3795 10.86 14.2661 10.32 13.1061 10.32C11.0528 10.32 9.43945 11.9333 9.43945 13.9867C9.43945 16.5067 11.7061 18.56 15.1395 21.68L16.1061 22.5533L17.0728 21.6733C20.5061 18.56 22.7728 16.5067 22.7728 13.9867C22.7728 11.9333 21.1595 10.32 19.1061 10.32ZM16.1728 20.6867L16.1061 20.7533L16.0395 20.6867C12.8661 17.8133 10.7728 15.9133 10.7728 13.9867C10.7728 12.6533 11.7728 11.6533 13.1061 11.6533C14.1328 11.6533 15.1328 12.3133 15.4861 13.2267H16.7328C17.0795 12.3133 18.0795 11.6533 19.1061 11.6533C20.4395 11.6533 21.4395 12.6533 21.4395 13.9867C21.4395 15.9133 19.3461 17.8133 16.1728 20.6867Z"
                        fill="#AFAFAF"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_19_5627">
                        <rect
                          x="8.10645"
                          y="8.32"
                          width="16"
                          height="16"
                          rx="5"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                ) : (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="32" height="32" rx="4.26667" fill="#FFD2EA" />
                    <g clip-path="url(#clip0_19_5483)">
                      <path
                        d="M16.1061 22.34L15.1395 21.46C11.7061 18.3467 9.43945 16.2933 9.43945 13.7733C9.43945 11.72 11.0528 10.1067 13.1061 10.1067C14.2661 10.1067 15.3795 10.6467 16.1061 11.5C16.8328 10.6467 17.9461 10.1067 19.1061 10.1067C21.1595 10.1067 22.7728 11.72 22.7728 13.7733C22.7728 16.2933 20.5061 18.3467 17.0728 21.4667L16.1061 22.34Z"
                        fill="#EC007F"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_19_5483">
                        <rect
                          width="16"
                          height="16"
                          fill="white"
                          transform="translate(8.10645 8.10666)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                )}
              </div>
              <div onClick={handleToggleDoubleTick} className="cursor-pointer">
                {!isActiveDoubleTick ? (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                  >
                    <rect
                      width="32"
                      height="32"
                      fill="url(#pattern0_19_5626)"
                    />
                    <defs>
                      <pattern
                        id="pattern0_19_5626"
                        patternContentUnits="objectBoundingBox"
                        width="1"
                        height="1"
                      >
                        <use
                          xlinkHref="#image0_19_5626"
                          transform="scale(0.0104167)"
                        />
                      </pattern>
                      <image
                        id="image0_19_5626"
                        width="96"
                        height="96"
                        preserveAspectRatio="none"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAADX0lEQVR4nO2bMY4bNxhG33AbN7GRlDmGXWiLNCpszWrLdD5I4s4GXKwNX8QXmBnJTiCks4v4Br5CACcwIMAA6UbayAutltRQ3vmp7zUCBO7P0ftAUiK5IIQQQgghhBBCCCGEEEIIIYQQQgghhBBC5KRpmlHXdU9uq747VMcWmM/nD5xzHXAxm81e3Eb9KnenVpjP5w+892+BH9fvVVX1sq7rLKMhtv5RBrBNzpocIaTUP7oAdslZ0yeE1PpHtQY0TTPy3v/JDjkAIYTf91mY96l/NAFsLIj3Ipp/8t4vvkf9o5iCYqaFDT557yfn5+fvv0f94gMYsnwoPIChy4eCA7AgHwoNwIp8KDAAS/KhsACsyYeCArAoHwoJwKp8KCAAy/LBeADW5YPhAEqQD0YDKEU+GAygJPlgLIDS5IOhAEqUD0YCWCwWd5bL5Ufg54jmyXKaphk55+bEH6ZkkQ87TsS6rnvSNM0oRyd964/H42UI4THw+YampuTDNQF0XfcMuHDOzdu2Pc3VWZ/60+n0L6AG/rumyV7TTuIxYlb5sGUKWsl5utlxCKGeTqfvcnTYt37Xdb8ALfDDZg0rc/5Vvglgi5zLB8gRQq76V0IwKx82Atgh5/JB+oSQu/4qhNfe+1+tyodVAKs7KheHeqBD1V8sFnfG4/Ey9jlue8HdhgOoquoN8E9E+3vOuTepC3Ni/eiFOUX+EBbcbVxOQbPZ7H4I4S3wU8Tf/RtCmKRMR4n1sy78Q5t2NvlmES4xhCHLhy1fQ0sKYejy4ZqtiBJCsCAfduwFrST9QdwHGFQIVuTDDZtxiR9kECFYkg8Ru6GWQrAmHyK3oy2EYFE+JJwHDDkEq/Ih8UBmiCGcnJx8sSof9jgRa9v2tKqqGZE/6VO/Qqbu16xeB7W9kMJeR5IDGwkxDFI+9DgTNhTCYOVDz0N5AyEMWj70/DfVyWTydwhhyv9z8S7uAo9S6td1/cF7H1v/KoOXD5mupUSOhFdnZ2e/7VN/j5FgQj5kvBd0Qwh7y1+TEIIZ+ZD5YtY1IfSWvyYiBFPy4QA3466EkE3+mh0hmJMPB7qa2LbtqXPuYV3Xzw9Rf8uPNZPywcjd0G1sjIQTq/LN0zTN6JD3V4UQQgghhBBCCCGEEEIIIYQQffkKDmknHuP9Jb4AAAAASUVORK5CYII="
                      />
                    </defs>
                  </svg>
                ) : (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                  >
                    <rect
                      width="32"
                      height="32"
                      fill="url(#pattern0_19_5610)"
                    />
                    <defs>
                      <pattern
                        id="pattern0_19_5610"
                        patternContentUnits="objectBoundingBox"
                        width="1"
                        height="1"
                      >
                        <use
                          xlinkHref="#image0_19_5610"
                          transform="scale(0.0104167)"
                        />
                      </pattern>
                      <image
                        id="image0_19_5610"
                        width="96"
                        height="96"
                        preserveAspectRatio="none"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAADfklEQVR4nO3bP1MTQRgG8GcPCwqV0dKKSpOUUoTCAsKoTOAqOz+I0smMBTp+EfsICJgEOy20NFg4wydwBh1nmHG4tcjekGD+3N5tYN/N8yuTvXeP5+VuSfYAiIiIiIiIiIiIiIiIiIiIiIiIiFyqtyrVuFnauKr60aQmlmCtVVqIkOxqha24ee/VVdRXrieVYq1VWlDAAYBb6WtK69eNle9Oroas9aeyAYPCSblogk39qWvAqHBSRZpgW3+q1oB6q1KNgCZGhAMAWqnneRbmPPWv2U4iVfc3M9nVwNy4sQo4OVNR+zLqT8UtKMttIaWAkzNEj3dq3z5fRv3gG+Bz+Oa1cPkevnk9TBLCN++FR0r45v2wSArfjAmHtPDNuDBIDN+MlU9q+Ga8bJLDN8fIJT18c5xMIYRvjpUnlPDN8bKEFL6pIUdo4Zs6MoQYvqnlv6X2/Ox1PfsDwJ1xY/OEU29VqjNI9jJvpjgKHxixJRk3Sxv1VqXqYpKi9Q+Xj08V8BTAn1HjpIUPDGnAerO0qRW2ZpDsxe3yoqvJitRv1I4+KpWsAvg96P28t53IZhvRcfimbr/1ZmkTCi96J4ZSq43lzicXExatH7fvPtA62gFwo7eGlHv+gNrnLobTewIumuCqfm8TJIdv6ncNC6f3RIo0wXV904S3CaInUsM3c3QXRK2wNakTmlT9pfb87OHy8WnW87jqBXcQswirfQA/xw3WwFyEZN9+Yc5e32ZhtgnfhwV3yFxdcbN8Xyt9AOB2huN+KaUe29yObOq7Xvh9u+1cmO9ciE3wOXwzZ7+QmuB7+Gbe/4XQBAnhm7kHMyF9QIYfAJ41QUr4Zv7hbH4QeNIESeGbcxhNUhOkhW/OYzwJTZAYvjmXbHxugtTwAcsNGR+bkGj9V2r4QI4dsbhdXoTW77N+pLf9E9L2+xqg+xVGlrG+hQ/k3JL06UrIwtfwgQJ7wlKa4HP4QMFNed+b4Hv4QMH/E96uHX1RStXTe/EYN6H1I5v6jZXO1wRR1vp9JIQPOHosJduVoN68q3We5alveyVICR9w+FzQ6CbkDz+VtQmSwgccP5g1uAnFw0+Na4K08IEJPBnX3wR34aeGNUFi+MCEHk2M2+XFROPhdq3zchL1L35Ykxo+IOTZ0EHSK0EBM1LDF6/eqlQn+fwqERERERERERERERERERX1D0q5hExk6frTAAAAAElFTkSuQmCC"
                      />
                    </defs>
                  </svg>
                )}
              </div>
            </div>
          </div>

          <div className="content-detail flex flex-col">
            <span className="font-bold">What is lorem ipsum</span>
            <span>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum. Lorem
              Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum.
            </span>
          </div>
        </div>
      </div>

      <div className="main-post flex bg-white border-4 border-gray-200 mx-7 mb-2">
        <div className="border-gray-200 border-8 flex flex-col justify-center items-center gap-2 w-50">
          <Image
            className="rounded-full mx-auto"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="image description"
            width={50}
            height={100}
          />
          <span className="font-bold">Member 03</span>
          <span className="text-gray-300">Company 01</span>
        </div>
        <div className="content bg-white w-full border-gray-200 border-8 flex flex-col gap-2 px-2 py-2">
          <div className="flex w-full justify-between items-center bg-white">
            <div className="text-gray-300 ">11/11/2021</div>

            <div className="flex gap-2">
              <div>50</div>
              <div onClick={handleToggleFavourite} className="cursor-pointer">
                {!isActiveFavourite ? (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="32" height="32" rx="5" fill="#D5D5D5" />
                    <g clip-path="url(#clip0_19_5627)">
                      <path
                        d="M19.1061 10.32C17.9461 10.32 16.8328 10.86 16.1061 11.7133C15.3795 10.86 14.2661 10.32 13.1061 10.32C11.0528 10.32 9.43945 11.9333 9.43945 13.9867C9.43945 16.5067 11.7061 18.56 15.1395 21.68L16.1061 22.5533L17.0728 21.6733C20.5061 18.56 22.7728 16.5067 22.7728 13.9867C22.7728 11.9333 21.1595 10.32 19.1061 10.32ZM16.1728 20.6867L16.1061 20.7533L16.0395 20.6867C12.8661 17.8133 10.7728 15.9133 10.7728 13.9867C10.7728 12.6533 11.7728 11.6533 13.1061 11.6533C14.1328 11.6533 15.1328 12.3133 15.4861 13.2267H16.7328C17.0795 12.3133 18.0795 11.6533 19.1061 11.6533C20.4395 11.6533 21.4395 12.6533 21.4395 13.9867C21.4395 15.9133 19.3461 17.8133 16.1728 20.6867Z"
                        fill="#AFAFAF"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_19_5627">
                        <rect
                          x="8.10645"
                          y="8.32"
                          width="16"
                          height="16"
                          rx="5"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                ) : (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="32" height="32" rx="4.26667" fill="#FFD2EA" />
                    <g clip-path="url(#clip0_19_5483)">
                      <path
                        d="M16.1061 22.34L15.1395 21.46C11.7061 18.3467 9.43945 16.2933 9.43945 13.7733C9.43945 11.72 11.0528 10.1067 13.1061 10.1067C14.2661 10.1067 15.3795 10.6467 16.1061 11.5C16.8328 10.6467 17.9461 10.1067 19.1061 10.1067C21.1595 10.1067 22.7728 11.72 22.7728 13.7733C22.7728 16.2933 20.5061 18.3467 17.0728 21.4667L16.1061 22.34Z"
                        fill="#EC007F"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_19_5483">
                        <rect
                          width="16"
                          height="16"
                          fill="white"
                          transform="translate(8.10645 8.10666)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                )}
              </div>
              <div onClick={handleToggleDoubleTick} className="cursor-pointer">
                {!isActiveDoubleTick ? (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                  >
                    <rect
                      width="32"
                      height="32"
                      fill="url(#pattern0_19_5626)"
                    />
                    <defs>
                      <pattern
                        id="pattern0_19_5626"
                        patternContentUnits="objectBoundingBox"
                        width="1"
                        height="1"
                      >
                        <use
                          xlinkHref="#image0_19_5626"
                          transform="scale(0.0104167)"
                        />
                      </pattern>
                      <image
                        id="image0_19_5626"
                        width="96"
                        height="96"
                        preserveAspectRatio="none"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAADX0lEQVR4nO2bMY4bNxhG33AbN7GRlDmGXWiLNCpszWrLdD5I4s4GXKwNX8QXmBnJTiCks4v4Br5CACcwIMAA6UbayAutltRQ3vmp7zUCBO7P0ftAUiK5IIQQQgghhBBCCCGEEEIIIYQQQgghhBBC5KRpmlHXdU9uq747VMcWmM/nD5xzHXAxm81e3Eb9KnenVpjP5w+892+BH9fvVVX1sq7rLKMhtv5RBrBNzpocIaTUP7oAdslZ0yeE1PpHtQY0TTPy3v/JDjkAIYTf91mY96l/NAFsLIj3Ipp/8t4vvkf9o5iCYqaFDT557yfn5+fvv0f94gMYsnwoPIChy4eCA7AgHwoNwIp8KDAAS/KhsACsyYeCArAoHwoJwKp8KCAAy/LBeADW5YPhAEqQD0YDKEU+GAygJPlgLIDS5IOhAEqUD0YCWCwWd5bL5Ufg54jmyXKaphk55+bEH6ZkkQ87TsS6rnvSNM0oRyd964/H42UI4THw+YampuTDNQF0XfcMuHDOzdu2Pc3VWZ/60+n0L6AG/rumyV7TTuIxYlb5sGUKWsl5utlxCKGeTqfvcnTYt37Xdb8ALfDDZg0rc/5Vvglgi5zLB8gRQq76V0IwKx82Atgh5/JB+oSQu/4qhNfe+1+tyodVAKs7KheHeqBD1V8sFnfG4/Ey9jlue8HdhgOoquoN8E9E+3vOuTepC3Ni/eiFOUX+EBbcbVxOQbPZ7H4I4S3wU8Tf/RtCmKRMR4n1sy78Q5t2NvlmES4xhCHLhy1fQ0sKYejy4ZqtiBJCsCAfduwFrST9QdwHGFQIVuTDDZtxiR9kECFYkg8Ru6GWQrAmHyK3oy2EYFE+JJwHDDkEq/Ih8UBmiCGcnJx8sSof9jgRa9v2tKqqGZE/6VO/Qqbu16xeB7W9kMJeR5IDGwkxDFI+9DgTNhTCYOVDz0N5AyEMWj70/DfVyWTydwhhyv9z8S7uAo9S6td1/cF7H1v/KoOXD5mupUSOhFdnZ2e/7VN/j5FgQj5kvBd0Qwh7y1+TEIIZ+ZD5YtY1IfSWvyYiBFPy4QA3466EkE3+mh0hmJMPB7qa2LbtqXPuYV3Xzw9Rf8uPNZPywcjd0G1sjIQTq/LN0zTN6JD3V4UQQgghhBBCCCGEEEIIIYQQffkKDmknHuP9Jb4AAAAASUVORK5CYII="
                      />
                    </defs>
                  </svg>
                ) : (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                  >
                    <rect
                      width="32"
                      height="32"
                      fill="url(#pattern0_19_5610)"
                    />
                    <defs>
                      <pattern
                        id="pattern0_19_5610"
                        patternContentUnits="objectBoundingBox"
                        width="1"
                        height="1"
                      >
                        <use
                          xlinkHref="#image0_19_5610"
                          transform="scale(0.0104167)"
                        />
                      </pattern>
                      <image
                        id="image0_19_5610"
                        width="96"
                        height="96"
                        preserveAspectRatio="none"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABmJLR0QA/wD/AP+gvaeTAAADfklEQVR4nO3bP1MTQRgG8GcPCwqV0dKKSpOUUoTCAsKoTOAqOz+I0smMBTp+EfsICJgEOy20NFg4wydwBh1nmHG4tcjekGD+3N5tYN/N8yuTvXeP5+VuSfYAiIiIiIiIiIiIiIiIiIiIiIiIiFyqtyrVuFnauKr60aQmlmCtVVqIkOxqha24ee/VVdRXrieVYq1VWlDAAYBb6WtK69eNle9Oroas9aeyAYPCSblogk39qWvAqHBSRZpgW3+q1oB6q1KNgCZGhAMAWqnneRbmPPWv2U4iVfc3M9nVwNy4sQo4OVNR+zLqT8UtKMttIaWAkzNEj3dq3z5fRv3gG+Bz+Oa1cPkevnk9TBLCN++FR0r45v2wSArfjAmHtPDNuDBIDN+MlU9q+Ga8bJLDN8fIJT18c5xMIYRvjpUnlPDN8bKEFL6pIUdo4Zs6MoQYvqnlv6X2/Ox1PfsDwJ1xY/OEU29VqjNI9jJvpjgKHxixJRk3Sxv1VqXqYpKi9Q+Xj08V8BTAn1HjpIUPDGnAerO0qRW2ZpDsxe3yoqvJitRv1I4+KpWsAvg96P28t53IZhvRcfimbr/1ZmkTCi96J4ZSq43lzicXExatH7fvPtA62gFwo7eGlHv+gNrnLobTewIumuCqfm8TJIdv6ncNC6f3RIo0wXV904S3CaInUsM3c3QXRK2wNakTmlT9pfb87OHy8WnW87jqBXcQswirfQA/xw3WwFyEZN9+Yc5e32ZhtgnfhwV3yFxdcbN8Xyt9AOB2huN+KaUe29yObOq7Xvh9u+1cmO9ciE3wOXwzZ7+QmuB7+Gbe/4XQBAnhm7kHMyF9QIYfAJ41QUr4Zv7hbH4QeNIESeGbcxhNUhOkhW/OYzwJTZAYvjmXbHxugtTwAcsNGR+bkGj9V2r4QI4dsbhdXoTW77N+pLf9E9L2+xqg+xVGlrG+hQ/k3JL06UrIwtfwgQJ7wlKa4HP4QMFNed+b4Hv4QMH/E96uHX1RStXTe/EYN6H1I5v6jZXO1wRR1vp9JIQPOHosJduVoN68q3We5alveyVICR9w+FzQ6CbkDz+VtQmSwgccP5g1uAnFw0+Na4K08IEJPBnX3wR34aeGNUFi+MCEHk2M2+XFROPhdq3zchL1L35Ykxo+IOTZ0EHSK0EBM1LDF6/eqlQn+fwqERERERERERERERERERX1D0q5hExk6frTAAAAAElFTkSuQmCC"
                      />
                    </defs>
                  </svg>
                )}
              </div>
            </div>
          </div>

          <div className="content-detail flex flex-col">
            <span className="font-bold">What is lorem ipsum</span>
            <span>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum. Lorem
              Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged. It was popularised
              in the 1960s with the release of Letraset sheets containing Lorem
              Ipsum passages, and more recently with desktop publishing software
              like Aldus PageMaker including versions of Lorem Ipsum.
            </span>
          </div>
        </div>
      </div>

      <div className="flex h-full gap-5 mx-auto">
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center my-8">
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
                  <>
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
                  </>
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

      <div className="comment flex bg-white border-4 border-gray-200 mx-7 mb-5">
        <div className="author border-gray-200 border-8 flex flex-col justify-center items-center gap-2 w-50">
          <Image
            className="rounded-full mx-auto"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="image description"
            width={50}
            height={100}
          />
          <span className="font-bold">Me</span>
        </div>
        <div className="content bg-white w-full border-gray-200 border-8 flex flex-col gap-2 px-2 py-2">
          <div className="content-detail flex flex-col">
            <Textarea placeholder="Write something..." />
          </div>
          <div className="text-right">
            <Button className="bg-blue-300">Send</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
