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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { tagSchema, TagSchemaType } from "@/lib/schemaTypes";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { DEFAULT_TAG_EDIT_FORM_VALUES } from "@/config/constants";
import { useTagBySlug } from "@/hooks/tagHooks/useTagQuery";
import { useUpdateTag } from "@/hooks/tagHooks/useTagMutation";

const EditTag = () => {
  const params = useParams();
  const slug = params?.slug as string;
  const { data: tag, isLoading } = useTagBySlug(slug);
  const id = tag?.id;
  const updateTagMutation = useUpdateTag();

  const form = useForm<TagSchemaType>({
    resolver: zodResolver(tagSchema),
    defaultValues: DEFAULT_TAG_EDIT_FORM_VALUES,
  });

  useEffect(() => {
    if (tag) {
      form.setValue("name", tag.name);
    }
  }, [tag]);

  const onSubmit = (data: TagSchemaType) => {
    if (!slug) return;

    updateTagMutation.mutate(
      { id, data },
      {
        onSuccess: () => {
          toast.success("Update tag successful!");
        },
        onError: (error) => {
          toast.error("Update tag failed");
          console.error(error);
        },
      }
    );
  };

  if (isLoading) {
    return <p> Loading...</p>;
  }

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Edit tag ID:{slug}</span>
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
export default EditTag;
