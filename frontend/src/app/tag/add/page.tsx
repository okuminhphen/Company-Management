"use client";

import Link from "next/link";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { tagSchema, TagSchemaType } from "@/lib/schemaTypes";
import { toast } from "react-toastify";
import { DEFAULT_TAG_ADD_FORM_VALUES } from "@/config/constants";
import { useCreateTag } from "@/hooks/tagHooks/useTagMutation";

const AddTag = () => {
  const createTagMutation = useCreateTag();

  const form = useForm<TagSchemaType>({
    resolver: zodResolver(tagSchema),
    defaultValues: DEFAULT_TAG_ADD_FORM_VALUES,
  });

  const onSubmit = (data: TagSchemaType) => {
    createTagMutation.mutate(
      { name: data.name },
      {
        onSuccess: () => {
          toast.success("Create tag successful!");
        },
        onError: (error) => {
          toast.error("Create tag failed");
          console.error("Error:", error);
        },
      }
    );
  };

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Create tag</span>
        <div>
          <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
            <Link href="/tag">Back</Link>
          </Button>
        </div>
      </div>
      <div className="mb-5">
        <Form {...form}>
          <div className="max-w-70 ml-8">
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex gap-4 w-full mt-3">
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
              </div>

              <Button
                type="submit"
                className="px-30 bg-sky-500 hover:bg-sky-700 mt-2"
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
export default AddTag;
