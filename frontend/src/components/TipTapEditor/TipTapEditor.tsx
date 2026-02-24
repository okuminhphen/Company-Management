"use client";

import type { JSONContent } from "@tiptap/react";
import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Underline } from "@tiptap/extension-underline";
import { Superscript } from "@tiptap/extension-superscript";
import { Subscript } from "@tiptap/extension-subscript";
import { TextAlign } from "@tiptap/extension-text-align";
import { Link } from "@tiptap/extension-link";
import { Image } from "@tiptap/extension-image";
import { ImageUploadNode } from "@/components/tiptap-node/image-upload-node";
import Emoji, { gitHubEmojis } from "@tiptap/extension-emoji";
import MenuBar from "./Menubar";
import { MAX_FILE_SIZE } from "@/config/constants";
import "@/components/tiptap-node/image-node/image-node.scss";
import "@/components/tiptap-node/paragraph-node/paragraph-node.scss";
import { extractImageSrc } from "@/utils/helper";
import { NodeJSON } from "@/lib/types/types";

type TiptapProps = {
  content?: string;
  onChange: (content: string) => void;
  editable?: boolean;
  onFilesChange?: (files: File[]) => void;
};

const TiptapEditor = ({
  content = "",
  onChange,
  editable = true,
  onFilesChange,
}: TiptapProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<Map<File, string>>(
    new Map()
  );

  const handleImageUpload = async (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setFilePreviews((prev) => new Map(prev).set(file, previewUrl));
    setFiles((prev) => [...prev, file]);
    return Promise.resolve(previewUrl);
  };

  useEffect(() => {
    if (onFilesChange) {
      onFilesChange(files);
    }
  }, [files, onFilesChange]);

  console.log(files);
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Superscript,
      Subscript,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({
        openOnClick: false,
      }),
      Image,
      ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: handleImageUpload,
        onError: (error) => console.error("Upload failed:", error),
      }),
      Emoji.configure({
        HTMLAttributes: {
          class: "my-custom-class",
        },
        emojis: gitHubEmojis,
        enableEmoticons: true,
      }),
    ],
    content: "",
    editorProps: {
      attributes: { class: "min-h-[200px] bg-slate-50 py-2 px-3" },
    },
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html);

      const json = editor.getJSON() as JSONContent;
      const imageNodes = extractImageSrc(json.content as NodeJSON[]);

      setFiles((prev) =>
        prev.filter((file) => imageNodes.includes(filePreviews.get(file) ?? ""))
      );
    },
  });
  useEffect(() => {
    if (onFilesChange) {
      onFilesChange(files);
    }
  }, [files, onFilesChange]);
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  return (
    <div className="border overflow-hidden">
      {editable && <MenuBar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;
