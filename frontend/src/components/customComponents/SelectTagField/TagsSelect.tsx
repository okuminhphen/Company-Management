"use client";

import { useEffect } from "react";
import { UseFormReturn, useWatch } from "react-hook-form";
import { X } from "lucide-react";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PostSchemaType } from "@/lib/schemaTypes";
import { useTagNames } from "@/hooks/tagHooks/useTagQuery";
import { TagName } from "@/lib/types/types";

export function TagsSelect({
  form,
  value,
}: {
  form: UseFormReturn<PostSchemaType>;
  value?: string[];
}) {
  const { data } = useTagNames();
  const tagNames: TagName[] = Array.isArray(data) ? data : [];

  const tags = useWatch({
    control: form.control,
    name: "tags",
  }) as string[];

  useEffect(() => {
    if (value && Array.isArray(value)) {
      const current = form.getValues("tags") || [];
      if (JSON.stringify(current) !== JSON.stringify(value)) {
        form.setValue("tags", value, { shouldValidate: true });
      }
    }
  }, [value, form]);

  const addTag = (tag: string) => {
    if (!tags.includes(tag)) {
      form.setValue("tags", [...tags, tag], { shouldValidate: true });
    }
  };
  const removeTag = (tag: string) => {
    const newTags = tags.filter((t) => t !== tag);
    form.setValue("tags", newTags, { shouldValidate: true });
  };

  return (
    <FormField
      control={form.control}
      name="tags"
      render={() => (
        <FormItem className="flex-1">
          <FormLabel className="mb-2">Tags</FormLabel>
          <Select onValueChange={addTag}>
            <FormControl>
              <SelectTrigger className="w-full h-10">
                <SelectValue placeholder="Select Tag">Select Tag</SelectValue>
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {tagNames?.map((opt: TagName) => (
                <SelectItem key={opt.id} value={opt.id.toString()}>
                  {opt.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Preview selected tags */}
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="flex items-center gap-1 px-2 py-1"
              >
                {tagNames?.find((opt) => opt.id.toString() === tag)?.name}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
