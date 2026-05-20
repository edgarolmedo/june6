import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

export type UploadResult = {
  url: string;
  publicId: string;
  mediaType: "IMAGE" | "AUDIO";
};

export async function uploadMedia(
  buffer: Buffer,
  mimeType: string
): Promise<UploadResult> {
  const isAudio = mimeType.startsWith("audio/");
  const isImage = mimeType.startsWith("image/");

  // Cloudinary usa resource_type "video" para audio también
  const resourceType = isImage ? "image" : "video";

  const folder = process.env.CLOUDINARY_FOLDER ?? "june6-diary";
  const base64 = `data:${mimeType};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(base64, {
    folder,
    resource_type: resourceType,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    mediaType: isAudio ? "AUDIO" : "IMAGE",
  };
}

export async function deleteMedia(publicId: string, mediaType: "IMAGE" | "AUDIO") {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: mediaType === "AUDIO" ? "video" : "image",
  });
}