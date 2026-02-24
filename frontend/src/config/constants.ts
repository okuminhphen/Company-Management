import {
  AccountFormSchemaType,
  LoginSchemaType,
  UserSchemaType,
  CompanySchemaType,
  TopicSchemaType,
  PostSchemaType,
} from "@/lib/schemaTypes";

export const DEFAULT_ACTIVE_STATUS = "active";

export const ROLE_OPTIONS = [
  { label: "Admin", value: "ADMIN" },
  { label: "Company Account", value: "AC_USER" },
  { label: "Member", value: "MEMBER" },
];

export const ACTIVE_OPTIONS = [
  { label: "Active", value: true },
  { label: "Inactive", value: false },
];

export const POST_STATUS_OPTIONS = [
  { label: "Resolve", value: true },
  { label: "Not resolve", value: false },
];

export const POST_TAGS_OPTIONS = [
  { label: "Tag 1", value: "tag 1" },
  { label: "Tag 2", value: "tag 2" },
  { label: "Tag 3", value: "tag 3" },
];

export const DEFAULT_ACCOUNT_FORM_VALUES: AccountFormSchemaType = {
  name: "",
  email: "user@example.com",
  oldPassword: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
};

export const DEFAULT_LOGIN_FORM_VALUES: LoginSchemaType = {
  email: "",
  password: "",
};

export const DEFAULT_USER_ADD_FORM_VALUES: UserSchemaType = {
  email: "",
  username: "",
  role: "",
  companyId: "",
  dateOfBirth: "",
  active: DEFAULT_ACTIVE_STATUS,
};

//temp user data
export const DEFAULT_USER_EDIT_FORM_VALUES: UserSchemaType = {
  email: "user@gmai.com",
  username: "tempUser",
  role: "admin",
  companyId: "company 1",
  dateOfBirth: "2000-11-11",
  active: DEFAULT_ACTIVE_STATUS,
};

export const DEFAULT_COMPANY_ADD_FORM_VALUES: CompanySchemaType = {
  name: "",
  avatar: undefined,
  address: "",
  maxUser: "0",
  expiredAt: "",
  active: DEFAULT_ACTIVE_STATUS,
};

export const DEFAULT_COMPANY_EDIT_FORM_VALUES: CompanySchemaType = {
  name: "exampleName",
  avatar: undefined,
  address: "example@gmail.com",
  maxUser: "10",
  expiredAt: "2025-8-8",
  active: "active",
};

export const DEFAULT_TOPIC_ADD_FORM_VALUES: TopicSchemaType = {
  name: "",
};

export const DEFAULT_TOPIC_EDIT_FORM_VALUES: TopicSchemaType = {
  name: "exampleName",
};

export const DEFAULT_TAG_ADD_FORM_VALUES: TopicSchemaType = {
  name: "",
};

export const DEFAULT_TAG_EDIT_FORM_VALUES: TopicSchemaType = {
  name: "exampleName",
};

export const DEFAULT_POST_ADD_FORM_VALUES: PostSchemaType = {
  title: "",
  content: "",
  topic: "",
  status: "true",
  tags: [],
};

export const DEFAULT_POST_EDIT_FORM_VALUES: PostSchemaType = {
  title: "currentTitle",
  content: "<p>Hello<p>",
  topic: "topic 1",
  status: "true",
  tags: [],
};

export const POSTS_FAKE_DATA = Array.from({ length: 35 }).map((_, idx) => ({
  title: `Post ${idx + 1}`,
  desc: `Description post ${idx + 1} .....`,
  comment: 100,
  date: "11/11/2011",
}));

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const API_URL = process.env.NEXT_PUBLIC_API_URL;
