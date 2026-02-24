"use client";

import Link from "next/link";
import { ROLE_OPTIONS, ACTIVE_OPTIONS } from "@/config/constants";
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
import { toast } from "react-toastify";
import { DEFAULT_USER_ADD_FORM_VALUES } from "@/config/constants";
import { useCreateUser } from "@/hooks/userHooks/useUserMutation";
import { useCompanyNames } from "@/hooks/companyHooks/useCompanyQuery";
import { CompanyName } from "@/lib/types/types";

const AddUser = () => {
  const createUserMutation = useCreateUser();
  const { data: companies, isLoading, error } = useCompanyNames();
  const form = useForm<UserSchemaType>({
    resolver: zodResolver(userSchema),
    defaultValues: DEFAULT_USER_ADD_FORM_VALUES,
  });

  const onSubmit = (data: UserSchemaType) => {
    const payload = {
      full_name: data.username,
      email: data.email,
      dob: data.dateOfBirth,
      role: data.role,
      company_id: Number(data.companyId),
      status: data.active === "active",
    };

    createUserMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Create user successful!");
      },
      onError: (error) => {
        toast.error("Create user failed");
        console.error("Error:", error);
      },
    });
  };

  if (isLoading) return <p>Loading companies...</p>;
  if (error) return <p>Error loading companies</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Create new user</span>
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
                        <Input className="" placeholder="Email" {...field} />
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
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-gray-100 text-base font-bold">
                            <SelectValue placeholder="Pick a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ROLE_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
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
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full bg-gray-100 text-base font-bold">
                            <SelectValue placeholder="Pick a company" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {companies.map((opt: CompanyName) => (
                            <SelectItem key={opt.id} value={opt.id.toString()}>
                              {opt.name}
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
                      <FormLabel>Date of birth</FormLabel>
                      <FormControl>
                        <div className="h-10">
                          <DatePicker
                            value={field.value}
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
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full h-10">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ACTIVE_OPTIONS.map((opt) => (
                            <SelectItem
                              key={opt.value.toString()}
                              value={opt.value.toString()}
                            >
                              {opt.label}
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
