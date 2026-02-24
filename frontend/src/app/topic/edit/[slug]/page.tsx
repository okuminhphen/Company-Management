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
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { topicSchema, TopicSchemaType } from "@/lib/schemaTypes";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { DEFAULT_TOPIC_EDIT_FORM_VALUES } from "@/config/constants";
import { useTopicBySlug } from "@/hooks/topicHooks/useTopicQuery";
import { useUpdateTopic } from "@/hooks/topicHooks/useTopicMutation";

const EditTopic = () => {
  const params = useParams();
  const slug = params?.slug as string;
  const { data: topic, isLoading } = useTopicBySlug(slug);
  const id = topic?.id;
  const updateTopicMutation = useUpdateTopic();
  const form = useForm<TopicSchemaType>({
    resolver: zodResolver(topicSchema),
    defaultValues: DEFAULT_TOPIC_EDIT_FORM_VALUES,
  });

  useEffect(() => {
    if (topic) {
      form.setValue("name", topic.name);
    }
  }, [topic]);

  const onSubmit = (data: TopicSchemaType) => {
    if (!slug) return;

    updateTopicMutation.mutate(
      { id, data },
      {
        onSuccess: () => {
          toast.success("Update topic successful!");
        },
        onError: (error) => {
          toast.error("Update topic failed");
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
        <span className="text-2xl font-bold">Edit topic: {slug}</span>
        <div>
          <Button className="mr-5 bg-blue-500 hover:bg-blue-800" asChild>
            <Link href="/topic">Back</Link>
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
export default EditTopic;
