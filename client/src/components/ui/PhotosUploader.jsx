
import { useState } from 'react';
import { Upload, X, ImagePlus } from 'lucide-react';

export default function PhotosUploader({ addedPhotos = [], onChange }) {
  const [photoLink, setPhotoLink] = useState('');

  const addPhotoByLink = async (e) => {
    e.preventDefault();

    if (!photoLink.trim()) return;

    onChange?.([...addedPhotos, photoLink.trim()]);
    setPhotoLink('');
  };

  const uploadPhoto = (e) => {
    const files = Array.from(e.target.files || []);

    const previews = files.map((file) => URL.createObjectURL(file));

    onChange?.([...addedPhotos, ...previews]);
  };

  const removePhoto = (photo) => {
    onChange?.(addedPhotos.filter((item) => item !== photo));
  };

  return (
    <div>
      <div className="mb-3 flex gap-2">
        <input
          type="text"
          value={photoLink}
          onChange={(e) => setPhotoLink(e.target.value)}
          placeholder="Add using a photo URL"
          className="w-full rounded-lg border px-3 py-2 outline-none"
        />

        <button
          onClick={addPhotoByLink}
          className="rounded-lg bg-gray-200 px-4 py-2"
        >
          Add
        </button>
      </div>

      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 hover:bg-gray-50">
        <Upload size={20} />
        <span>Upload photos</span>

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={uploadPhoto}
          className="hidden"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {addedPhotos.map((photo, index) => (
          <div key={`${photo}-${index}`} className="relative">
            <img
              src={photo}
              alt={`Property ${index + 1}`}
              className="h-32 w-full rounded-lg object-cover"
            />

            <button
              type="button"
              onClick={() => removePhoto(photo)}
              className="absolute right-2 top-2 rounded-full bg-white p-1 shadow"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        {addedPhotos.length === 0 && (
          <div className="col-span-full flex items-center justify-center gap-2 py-4 text-gray-400">
            <ImagePlus size={20} />
            <span>No photos added yet</span>
          </div>
        )}
      </div>
    </div>
  );
}
