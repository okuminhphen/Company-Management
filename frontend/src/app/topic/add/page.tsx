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
import { topicSchema, TopicSchemaType } from "@/lib/schemaTypes";
import { toast } from "react-toastify";
import { useCreateTopic } from "@/hooks/topicHooks/useTopicMutation";
import { DEFAULT_TOPIC_ADD_FORM_VALUES } from "@/config/constants";

const AddTopic = () => {
  const createTopicMutation = useCreateTopic();

  const form = useForm<TopicSchemaType>({
    resolver: zodResolver(topicSchema),
    defaultValues: DEFAULT_TOPIC_ADD_FORM_VALUES,
  });

  const onSubmit = (data: TopicSchemaType) => {
    createTopicMutation.mutate(
      { name: data.name },
      {
        onSuccess: () => {
          toast.success("Create topic successful!");
        },
        onError: (error) => {
          toast.error("Create topic failed");
          console.error("Error:", error);
        },
      }
    );
  };

  return (
    <div className="container max-w-full">
      <div className="flex justify-between">
        <span className="text-2xl font-bold">Create topic</span>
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
export default AddTopic;
