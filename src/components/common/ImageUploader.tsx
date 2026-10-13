import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Link as LinkIcon, X, CheckCircle2, Loader2, Plus, Sparkles, Folder } from 'lucide-react';
import { uploadService } from '../../services/uploadService';

interface ImageUploaderProps {
  label?: string;
  folder?: 'products' | 'categories' | 'collections' | 'reviews' | 'avatars' | 'general';
  value?: string | string[]; // Single URL or array of URLs
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  helpText?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label = 'UPLOAD IMAGE',
  folder = 'general',
  value,
  onChange,
  multiple = false,
  maxFiles = 8,
  helpText = 'Drag & drop or browse from device (.jpg, .png, .webp, .gif up to 15MB)',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [activeTab, setActiveTab] = useState<'device' | 'url'>('device');
  const [manualUrl, setManualUrl] = useState('');
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Normalize image list
  const currentImages: string[] = multiple
    ? Array.isArray(value)
      ? value
      : value
      ? [value]
      : []
    : typeof value === 'string' && value
    ? [value]
    : [];

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadFeedback(null);

    try {
      if (multiple) {
        const fileArray = Array.from(files);
        const uploaded = await uploadService.uploadMultipleImages(fileArray, folder);
        const newUrls = uploaded.map((u) => u.url);
        const combined = [...currentImages, ...newUrls].slice(0, maxFiles);
        onChange(combined);
        setUploadFeedback(`Uploaded ${uploaded.length} photo(s) to wwwroot/uploads/${folder}/`);
      } else {
        const file = files[0];
        const uploaded = await uploadService.uploadImage(file, folder);
        onChange(uploaded.url);
        setUploadFeedback(`Saved to wwwroot/uploads/${folder}/${uploaded.fileName}`);
      }
    } catch (err: any) {
      alert(`Upload error: ${err.message || 'Could not upload file'}`);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleManualUrlAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualUrl.trim()) return;

    if (multiple) {
      if (!currentImages.includes(manualUrl.trim())) {
        onChange([...currentImages, manualUrl.trim()]);
      }
    } else {
      onChange(manualUrl.trim());
    }
    setManualUrl('');
    setUploadFeedback('Image URL added.');
  };

  const handleRemoveImage = (indexToRemove: number) => {
    if (multiple) {
      onChange(currentImages.filter((_, idx) => idx !== indexToRemove));
    } else {
      onChange('');
    }
    setUploadFeedback(null);
  };

  const handleSetPrimary = (index: number) => {
    if (!multiple || index === 0) return;
    const item = currentImages[index];
    const filtered = currentImages.filter((_, idx) => idx !== index);
    onChange([item, ...filtered]);
  };

  return (
    <div className="space-y-3 font-mono text-xs">
      {/* Label & Tabs Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <label className="text-reckless-muted uppercase font-bold flex items-center gap-1.5">
          <Folder className="w-3.5 h-3.5 text-reckless-acid" />
          <span>{label}</span>
          <span className="text-[10px] text-reckless-acid px-1.5 py-0.2 bg-reckless-acid/10 border border-reckless-acid/30">
            /{folder}
          </span>
        </label>

        {/* Device vs URL Mode Toggle */}
        <div className="flex bg-reckless-black border border-white/20 p-0.5 self-start sm:self-auto text-[11px]">
          <button
            type="button"
            onClick={() => setActiveTab('device')}
            className={`px-3 py-1 uppercase flex items-center gap-1.5 transition-colors ${
              activeTab === 'device' ? 'bg-white text-black font-bold' : 'text-reckless-muted hover:text-white'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>FROM DEVICE</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-3 py-1 uppercase flex items-center gap-1.5 transition-colors ${
              activeTab === 'url' ? 'bg-white text-black font-bold' : 'text-reckless-muted hover:text-white'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            <span>PASTE URL</span>
          </button>
        </div>
      </div>

      {/* Hidden native input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={(e) => handleFilesSelected(e.target.files)}
        className="hidden"
      />

      {/* Upload Zone (Device Mode) */}
      {activeTab === 'device' && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFilesSelected(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed p-6 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center space-y-2.5 ${
            dragOver
              ? 'border-reckless-acid bg-reckless-acid/10 scale-[1.01]'
              : 'border-white/20 bg-reckless-black/60 hover:border-white/50 hover:bg-white/5'
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 py-4 text-reckless-acid">
              <Loader2 className="w-8 h-8 animate-spin" />
              <span className="font-bold text-xs uppercase tracking-wider">
                UPLOADING TO WWWROOT/UPLOADS/{folder.toUpperCase()}...
              </span>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 bg-white/5 border border-white/20 flex items-center justify-center text-reckless-offwhite group-hover:border-white">
                <Upload className="w-6 h-6 text-reckless-acid" />
              </div>
              <div className="space-y-0.5">
                <span className="font-display font-bold text-sm text-white uppercase tracking-wider block">
                  CLICK TO BROWSE DEVICE OR DRAG PHOTO HERE
                </span>
                <p className="text-reckless-muted text-[11px] max-w-sm mx-auto">{helpText}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 text-reckless-offwhite text-[10px] uppercase font-bold border border-white/20">
                <Folder className="w-3 h-3 text-reckless-acid" /> SAVES TO WWWROOT/UPLOADS/{folder.toUpperCase()}/
              </span>
            </>
          )}
        </div>
      )}

      {/* URL Input (Paste URL Mode) */}
      {activeTab === 'url' && (
        <form onSubmit={handleManualUrlAdd} className="flex gap-2">
          <input
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://example.com/photos/streetwear-image.jpg"
            className="flex-1 bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
          />
          <button
            type="submit"
            className="streetwear-btn-primary py-2.5 px-4 text-xs whitespace-nowrap flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ADD URL</span>
          </button>
        </form>
      )}

      {/* Success Notification Feedback */}
      {uploadFeedback && (
        <div className="p-2.5 bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between text-emerald-300 text-[11px]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {uploadFeedback}
          </span>
          <button
            type="button"
            onClick={() => setUploadFeedback(null)}
            className="text-emerald-400 hover:text-white ml-2"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Preview Thumbnails Grid */}
      {currentImages.length > 0 && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-[11px] text-reckless-muted">
            <span>
              {multiple ? `GALLERY PHOTOS (${currentImages.length}/${maxFiles})` : 'PHOTO PREVIEW'}
            </span>
            {multiple && currentImages.length > 1 && (
              <span className="text-[10px] text-reckless-acid">★ Click any photo to set as Cover</span>
            )}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {currentImages.map((imgUrl, idx) => (
              <div
                key={idx}
                onClick={() => handleSetPrimary(idx)}
                className={`group relative aspect-[3/4] bg-black border overflow-hidden transition-all ${
                  idx === 0
                    ? 'border-reckless-acid ring-1 ring-reckless-acid/50'
                    : 'border-white/20 hover:border-white cursor-pointer'
                }`}
                title={idx === 0 ? 'Primary Cover Photo' : 'Click to set as primary cover photo'}
              >
                <img src={imgUrl} alt={`Uploaded ${idx + 1}`} className="w-full h-full object-cover" />

                {/* Primary Cover Badge */}
                {idx === 0 && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-reckless-acid text-black font-black text-[9px] uppercase tracking-wider">
                    COVER
                  </span>
                )}

                {/* Delete Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveImage(idx);
                  }}
                  className="absolute top-1 right-1 p-1 bg-black/80 text-white hover:bg-red-600 hover:text-white transition-colors"
                  aria-label="Remove image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* File path tooltip / badge on hover */}
                <div className="absolute inset-x-0 bottom-0 p-1 bg-black/90 text-[9px] text-reckless-muted truncate opacity-0 group-hover:opacity-100 transition-opacity">
                  {imgUrl.split('/').pop()}
                </div>
              </div>
            ))}

            {/* Quick Add Plus Tile (Multiple Mode) */}
            {multiple && currentImages.length < maxFiles && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="aspect-[3/4] border border-dashed border-white/20 hover:border-white bg-white/5 flex flex-col items-center justify-center gap-1 text-reckless-muted hover:text-white transition-all"
              >
                <Plus className="w-5 h-5" />
                <span className="text-[10px] uppercase font-bold">ADD MORE</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
