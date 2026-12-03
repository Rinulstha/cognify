import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export const uploadPdfBuffer = (buffer, publicId) => new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream(
    {
      resource_type: 'image',
      folder: 'cognify/documents',
      public_id: publicId,
      format: 'pdf',
      type: 'upload',
    },
    (error, result) => {
      if (error) return reject(error);
      resolve(result);
    },
  );

  stream.end(buffer);
});

export const deletePdfAsset = (publicId, resourceType = 'image') => cloudinary.uploader.destroy(publicId, {
  resource_type: resourceType,
  type: 'upload',
});
