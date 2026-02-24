"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { userSchema, UserSchemaType } from "@/lib/schemaTypes";
import DatePicker from "@/components/DatePicker";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import { DEFAULT_USER_EDIT_FORM_VALUES } from "@/config/constants";
import { useUserBySlug } from "@/hooks/userHooks/useUserQuery";
import { ROLE_OPTIONS } from "@/config/constants";
import { useCompanyNames } from "@/hooks/companyHooks/useCompanyQuery";
import { CompanyName } from "@/lib/types/types";
import { ACTIVE_OPTIONS } from "@/config/constants";
import { useUpdateUser } from "@/hooks/userHooks/useUserMutation";
import { toDateInputValue } from "@/utils/dateValue";
import { useCurrentUser } from "@/hooks/authHooks/useAuthUserQuery";

const AddUser = () => {
  const { data: currentUser } = useCurrentUser();
  const isAbleToEditEmail = currentUser?.data?.role === "ADMIN";
  const params = useParams();
  const slug = params.slug as string;
  const updateUserMutation = useUpdateUser();
  const { data: user, isLoading, error } = useUserBySlug(slug);
  console.log("user", user);
  const id = user?.id;
  const { data: companies } = useCompanyNames();
  const form = useForm<UserSchemaType>({
    resolver: zodResolver(userSchema),
    defaultValues: DEFAULT_USER_EDIT_FORM_VALUES,
  });

  useEffect(() => {
    if (user) {
      form.setValue("email", user.email ?? "");
      form.setValue("username", user.full_name ?? "");
      form.setValue("role", user.role ?? "");
      form.setValue(
        "companyId",
        user.company_id ? user.company_id.toString() : ""
      );
      form.setValue("dateOfBirth", user.dob ? toDateInputValue(user.dob) : "");
      console.log(toDateInputValue(user.dob));
      form.setValue("active", user.status.toString());
    }
  }, [user, form]);

  const onSubmit = (data: UserSchemaType) => {
    if (!slug) return;
    const payload = {
      email: data.email,
      full_name: data.username,
      role: data.role,
      company_id: Number(data.companyId),
      dob: data.dateOfBirth,
      status: data.active,
    };

    updateUserMutation.mutate(
      { id, data: payload },
      {
        onSuccess: () => {
          toast.success("Update user successful!");
        },
        onError: (error) => {
          toast.error("Update user failed");
          console.error(error);
        },
      }
    );
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading user</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Edit User: {slug}</span>
        <div>
          <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
            <Link href="/user">Back</Link>
          </Button>
        </div>
      </div>
      <div className="mb-5">
        <Form {...form}>
          <div className="max-w-3xl ml-8">
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex gap-4 w-full mt-3 mb-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          className=""
                          placeholder="Email"
                          {...field}
                          disabled={!isAbleToEditEmail}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input className="" placeholder="Username" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex gap-4 w-full mb-4">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Role</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={user.role}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-gray-100 text-base font-bold">
                            <SelectValue placeholder="Pick a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ROLE_OPTIONS.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                              {role.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyId"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Company</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={
                          user.company_id ? user.company_id.toString() : ""
                        }
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-gray-100 text-base font-bold">
                            <SelectValue placeholder="Pick a company" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {companies?.map((company: CompanyName) => (
                            <SelectItem
                              key={company.id}
                              value={company.id.toString()}
                            >
                              {company.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex gap-4 w-full">
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field, fieldState }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <div className="h-10">
                          <DatePicker
                            value={toDateInputValue(user.dob)}
                            onChange={field.onChange}
                            error={fieldState.error}
                          />
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="active"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="mb-2">Active</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={user?.status?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full h-10">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ACTIVE_OPTIONS.map((status) => (
                            <SelectItem
                              key={status.value.toString()}
                              value={status.value.toString()}
                            >
                              {status.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="px-30 bg-sky-500 hover:bg-sky-700 mt-10"
              >
                Save
              </Button>
            </form>
          </div>
        </Form>
      </div>
      {/* form... */}
    </div>
  );
};
export default AddUser;
