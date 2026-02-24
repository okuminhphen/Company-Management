"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { POST_STATUS_OPTIONS } from "@/config/constants";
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
import { postSchema, PostSchemaType } from "@/lib/schemaTypes";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { DEFAULT_POST_EDIT_FORM_VALUES } from "@/config/constants";
import TipTapEditor from "@/components/TipTapEditor/TipTapEditor";
import { usePostBySlug } from "@/hooks/postHooks/usePostQuery";
import { useTopicNames } from "@/hooks/topicHooks/useTopicQuery";
import { TopicName, PostTag } from "@/lib/types/types";
import { TagsSelect } from "@/components/customComponents/SelectTagField/TagsSelect";
import { useUploadImages } from "@/hooks/uploadHooks/useUploadMutation";
import { useCurrentUser } from "@/hooks/authHooks/useAuthUserQuery";
import { useUpdatePost } from "@/hooks/postHooks/usePostMutation";

const EditPost = () => {
  const [files, setFiles] = useState<File[]>([]);
  console.log("image File:,", files);
  const params = useParams();
  const slug = params?.slug as string;
  const { data: postSlug, isLoading } = usePostBySlug(slug);
  console.log(postSlug);
  const uploadImagesMutation = useUploadImages();
  const { data: topicData } = useTopicNames();
  const { data: currentUser } = useCurrentUser();
  const currentUserId = currentUser?.data.id;
  const topicNames: TopicName[] = Array.isArray(topicData) ? topicData : [];
  const updatePostMutation = useUpdatePost();
  const tagIds =
    postSlug?.postTags?.map((pt: PostTag) => pt.tag_id.toString()) ?? [];
  const form = useForm<PostSchemaType>({
    resolver: zodResolver(postSchema),
    defaultValues: DEFAULT_POST_EDIT_FORM_VALUES,
  });

  useEffect(() => {
    if (postSlug) {
      form.setValue("title", postSlug.title);
      form.setValue("content", postSlug.description);
    }
  }, [postSlug, form]);

  const onSubmit = (data: PostSchemaType) => {
    const hasFiles = files && files.length > 0;

    if (hasFiles) {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("files", file);
      });

      uploadImagesMutation.mutate(formData, {
        onSuccess: (uploadedImages: { url: string; public_id: string }[]) => {
          let contentWithImages = data.content;
          files.forEach((file, index) => {
            const cloudinaryUrl = uploadedImages[index].url;
            contentWithImages = contentWithImages.replace(
              new RegExp(`src="blob:[^"]+"`, "i"),
              `src="${cloudinaryUrl}"`
            );
          });

          const payload = {
            title: data.title,
            description: contentWithImages,
            tag_ids: data.tags,
            topic_id: Number(data.topic),
            status: data.status,
            user_id: currentUserId,
          };

          updatePostMutation.mutate(
            {
              id: postSlug.id,
              data: payload,
            },
            {
              onSuccess: () => {
                toast.success("Update post successful!");
              },
              onError: () => {
                toast.error("Update post failed!");
              },
            }
          );
        },
        onError: (err) => {
          console.error("Upload failed:", err);
          toast.error("Upload failed!");
        },
      });
    } else {
      const payload = {
        title: data.title,
        description: data.content,
        tag_ids: data.tags,
        topic_id: Number(data.topic),
        status: data.status,
        user_id: currentUserId,
      };

      updatePostMutation.mutate(
        {
          id: postSlug.id,
          data: payload,
        },
        {
          onSuccess: () => {
            toast.success("Update post successful!");
          },
          onError: () => {
            toast.error("Update post failed!");
          },
        }
      );
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Edit post :{slug}</span>
        <div>
          <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
            <Link href="/post">Back</Link>
          </Button>
        </div>
      </div>
      <div className="mb-5">
        <Form {...form}>
          <div className="max-w-3xl ml-8">
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex gap-4 w-1/2 mt-3 mb-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input className="" placeholder="Title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex gap-4 w-full mb-4">
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <TipTapEditor
                          content={field.value}
                          onChange={(content) => {
                            field.onChange(content);
                          }}
                          onFilesChange={setFiles}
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
                  name="topic"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="mb-2">Topic</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={postSlug?.topic_id?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full h-10">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {topicNames?.map((opt: TopicName) => (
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
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="mb-2">Status</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={postSlug?.status?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full h-10">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {POST_STATUS_OPTIONS.map((opt) => (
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
              <div className="flex gap-4 w-1/2 mt-3">
                <TagsSelect form={form} value={tagIds} />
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

export default EditPost;
