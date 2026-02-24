import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useFormContext } from "react-hook-form";
import { useEffect, useState } from "react";
import { CompanySchemaType } from "@/lib/schemaTypes";
import { Label } from "@/components/ui/label";

interface ImageUploadFieldProps {
  logo?: string;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ logo }) => {
  const { setValue, watch } = useFormContext<CompanySchemaType>();
  const file = watch("avatar");
  const [previewUrl, setPreviewUrl] = useState<string | null>(logo || null);

  useEffect(() => {
    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(logo ?? null);
    }
  }, [file, logo]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("avatar", file, { shouldValidate: true });
    }
  };

  return (
    <FormField
      name="avatar"
      render={() => (
        <FormItem>
          <FormControl>
            <div className="flex items-center gap-4">
              <div className="grid max-w-sm items-center gap-3">
                <Label
                  htmlFor="avatar-upload"
                  className="cursor-pointer inline-block bg-gray-300  px-4 py-2 rounded text-center select-none"
                >
                  Upload
                </Label>
                <Input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
              {file instanceof File && (
                <span className="text-sm text-muted-foreground truncate max-w-xs">
                  {file.name}
                </span>
              )}
              <Avatar className="h-16 w-16">
                <AvatarImage
                  src={previewUrl ?? undefined}
                  alt="Preview"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "";
                  }}
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ImageUploadField;
