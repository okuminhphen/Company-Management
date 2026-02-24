"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ACTIVE_OPTIONS } from "@/config/constants";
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
import { companySchema, CompanySchemaType } from "@/lib/schemaTypes";
import DatePicker from "@/components/DatePicker";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { DEFAULT_COMPANY_EDIT_FORM_VALUES } from "@/config/constants";
import ImageUploadField from "@/components/ImageUploadField";
import { useCompanyById } from "@/hooks/companyHooks/useCompanyQuery";
import { useUpdateCompany } from "@/hooks/companyHooks/useCompanyMutation";

const EditCompany = () => {
  const params = useParams();
  const id = Number(params?.id);
  const { data, isLoading } = useCompanyById(id);
  const updateCompanyMutation = useUpdateCompany();

  const company = data;
  const form = useForm<CompanySchemaType>({
    resolver: zodResolver(companySchema),
    defaultValues: DEFAULT_COMPANY_EDIT_FORM_VALUES,
  });
  console.log(company);
  useEffect(() => {
    if (!company) return;

    form.setValue("address", company.address ?? "");
    form.setValue("name", company.name ?? "");
    form.setValue("maxUser", company.max_users ?? 0);
    form.setValue(
      "expiredAt",
      company.expired_time ? company.expired_time.substring(0, 10) : ""
    );
    form.setValue("active", company.status ? "true" : "false");
    form.setValue("avatar", company.logo ?? "");
  }, [company]);

  const onSubmit = (data: CompanySchemaType) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("expired_time", data.expiredAt);
    formData.append("max_users", String(data.maxUser));
    if (data.active === "active") {
      formData.append("status", "true");
    } else {
      formData.append("status", "false");
    }

    if (data.avatar && data.avatar instanceof File) {
      formData.append("logo", data.avatar);
    }
    updateCompanyMutation.mutate(
      { id, data: formData },
      {
        onSuccess: () => {
          toast.success("Update company successful!");
        },
        onError: (error) => {
          toast.error("Update failed!");
          console.error(error);
        },
      }
    );
  };

  if (isLoading) return <p>Loading company...</p>;
  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Edit company ID:{id}</span>
        <div>
          <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
            <Link href="/company">Back</Link>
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
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input className="" placeholder="Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="">
                  <FormLabel
                    className={`whitespace-nowrap ${
                      form.formState.errors.avatar ? "text-destructive" : ""
                    }`}
                  >
                    Avatar
                  </FormLabel>
                  <ImageUploadField logo={company?.logo} />
                </div>
              </div>
              <div className="flex gap-4 w-full mb-4">
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input className="" placeholder="Address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maxUser"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Max users</FormLabel>
                      <FormControl>
                        <Input
                          className=""
                          placeholder="Max users"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex gap-4 w-full">
                <FormField
                  control={form.control}
                  name="expiredAt"
                  render={({ field, fieldState }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Expired At</FormLabel>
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
                  render={({ field }) => {
                    return (
                      <FormItem className="flex-1">
                        <FormLabel className="mb-2">Active</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={company?.status?.toString()}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full h-10">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectContent>
                              {ACTIVE_OPTIONS.map((opt) => {
                                return (
                                  <SelectItem
                                    key={opt.value.toString()}
                                    value={opt.value.toString()}
                                  >
                                    {opt.label}
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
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
export default EditCompany;
