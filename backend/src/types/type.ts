import { Company, Topic, Tag, User, Post } from '@prisma/client';

type TopicWithPostCount = Topic & {
  postsCount: number;
};

export type TagWithPostCount = Tag & {
  postsCount: number;
};

export type PaginatedCompanyResult = {
  data: Company[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PaginatedTopicResult = {
  data: TopicWithPostCount[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PaginatedTagResult = {
  data: TagWithPostCount[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PaginatedUserResult = {
  data: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PaginatedUPostResult = {
  data: Post[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
