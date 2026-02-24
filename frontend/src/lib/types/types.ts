export type Company = {
  id: number;
  name: string;
  address: string;
  status: boolean;
  expired_time: string;
  logo: string;
  max_users: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Topic = {
  id: number;
  name: string;
  slug: string;
  postsCount: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Tag = {
  id: number;
  name: string;
  slug: string;
  postsCount: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type User = {
  id: number;
  email: string;
  full_name?: string;
  password?: string;
  googleId?: string;
  role: string;
  dob: string;
  slug: string;
  status: boolean;
  avatar: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type Post = {
  id: number;
  description: string;
  slug: string;
  status: boolean;
  title: string;
  topic_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  postTags: PostTag[];
  user: UserName;
};

export type CompanyName = {
  id: number;
  name: string;
};

export type TopicName = {
  id: number;
  name: string;
};

export type TagName = {
  id: number;
  name: string;
};

export type UserName = {
  id: number;
  full_name: string;
};

export type NodeJSON = {
  type: string;
  attrs?: {
    src?: string;
    [key: string]: unknown;
  };
  content?: NodeJSON[];
};

export type PostPayload = {
  title: string;
  description: string;
  tag_ids: string[];
  topic_id: number;
  status: string;
  user_id: number;
};

export type PostTag = {
  tag_id: number;
  tag: {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at: string;
    deleted_at?: string | null;
  };
  created_at: string;
  post_id: number;
};
