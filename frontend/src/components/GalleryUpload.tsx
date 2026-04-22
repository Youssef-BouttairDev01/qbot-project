import { useDropzone } from "react-dropzone";
import { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import API from "@/lib/api";

interface GalleryUploadProps {
  images: string[];
  onChange: (urls: string[]) => void;
}

export function GalleryUpload({ images, onChange }: GalleryUploadProps) {
  const [uploading, setUploading] = useState(false);

  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploading(true);
    const newUrls: string[] = [];
    for (const file of acceptedFiles) {
      const formData = new FormData();
      formData.append("image", file);
      try {
        const res = await API.post("/admin/upload", formData);
        newUrls.push(res.data.url);
      } catch (error) {
        console.error("Upload failed", file.name);
      }
    }
    onChange([...images, ...newUrls]);
    setUploading(false);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
  });

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    onChange(newImages);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {images.map((url, i) => (
          <div key={i} className="relative w-20 h-20">
            <img src={url} alt="" className="w-full h-full object-cover rounded" />
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        <div
          {...getRootProps()}
          className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:border-primary transition-colors"
        >
          <input {...getInputProps()} />
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground" />
          ) : (
            <Upload className="h-5 w-5 mx-auto text-muted-foreground" />
          )}
        </div>
      </div>
    </div>
  );
}