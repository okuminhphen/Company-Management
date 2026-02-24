"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useRef, useState, ChangeEvent } from "react";
import DatePicker from "@/components/DatePicker";
import "flowbite";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import Form from "next/form";
import Image from "next/image";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { accountFormSchema, AccountFormSchemaType } from "@/lib/schemaTypes";
import { DEFAULT_ACCOUNT_FORM_VALUES } from "@/config/constants";

const AccountPage = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AccountFormSchemaType>({
    mode: "onChange",
    resolver: zodResolver(accountFormSchema),
    defaultValues: DEFAULT_ACCOUNT_FORM_VALUES,
  });

  const [avatar, setAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onSubmit: SubmitHandler<AccountFormSchemaType> = async (data) => {
    console.log("Form data:", data);
    toast.success("Send successful");
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setAvatar(previewURL);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="container max-w-full">
      <div className="font-bold text-lg ml-5">Account Info</div>
      <div className="flex ml-5">
        <Image
          className="rounded-full"
          src={
            avatar ||
            "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
          }
          width={100}
          height={20}
          alt="image description"
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleAvatarChange}
          className="hidden"
        />
        <svg
          className="w-6 h-6 text-gray-800 dark:text-white mt-28"
          onClick={handleUploadClick}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 18V8a1 1 0 0 1 1-1h1.5l1.707-1.707A1 1 0 0 1 8.914 5h6.172a1 1 0 0 1 .707.293L17.5 7H19a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"
          />
          <path
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
        </svg>
      </div>
      <div className="form ml-5">
        <Form onSubmit={handleSubmit(onSubmit)} className="max-w-7xl" action="">
          {/* Name & Email */}
          <div className="flex gap-4 mb-5">
            <div className="w-1/2">
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                {...register("name")}
                className={`shadow-xs bg-white border ${
                  errors.name
                    ? "border-red-500 ring-red-500"
                    : "border-gray-300"
                } text-gray-900 text-sm rounded-lg 
      focus:ring-blue-500 focus:border-blue-500 
      block w-full p-2.5`}
                placeholder="Name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="w-full">
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                {...register("email")}
                className="shadow-xs bg-gray-200 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder="Email"
                disabled
              />
            </div>
          </div>
          {/*  Passwords */}
          <div className="flex gap-4 mb-5">
            <div className="flex-1">
              <label
                htmlFor="oldPassword"
                className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white"
              >
                Old password
              </label>
              <input
                type="password"
                id="oldPassword"
                {...register("oldPassword")}
                className={`shadow-xs bg-white border ${
                  errors.oldPassword
                    ? "border-red-500 ring-red-500"
                    : "border-gray-300"
                } text-gray-900 text-sm rounded-lg 
      focus:ring-blue-500 focus:border-blue-500 
      block w-full p-2.5`}
                placeholder="Old password"
              />
              {errors.oldPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.oldPassword.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                {...register("password")}
                className={`shadow-xs bg-white border ${
                  errors.password
                    ? "border-red-500 ring-red-500"
                    : "border-gray-300"
                } text-gray-900 text-sm rounded-lg 
      focus:ring-blue-500 focus:border-blue-500 
      block w-full p-2.5`}
                placeholder="Password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <label
                htmlFor="confirmPassword"
                className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white"
              >
                Confirm password
              </label>
              <input
                type="password"
                id="confirmPassword"
                {...register("confirmPassword")}
                className={`shadow-xs bg-white border ${
                  errors.confirmPassword
                    ? "border-red-500 ring-red-500"
                    : "border-gray-300"
                } text-gray-900 text-sm rounded-lg 
      focus:ring-blue-500 focus:border-blue-500 
      block w-full p-2.5`}
                placeholder="Confirm password"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>
          {/* Dob */}
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <div>
                <label htmlFor="dateOfBirth">Date of Birth</label>
                <DatePicker
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.dateOfBirth}
                />
              </div>
            )}
          />
          {/* Save button for submitting */}
          <div className="flex justify-start">
            <button
              type="submit"
              className="px-40 py-2 mb-10 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
              disabled={isSubmitting}
            >
              Save
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default AccountPage;
