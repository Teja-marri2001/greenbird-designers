import React, { useRef, useState } from 'react';
import { Upload, FileImage, X, AlertCircle, Sparkles } from 'lucide-react';

const MAX_FILES = 3;
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB per image
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const CustomRequestStepImages = ({ files, onFilesChange, errors }) => {
  const [dragActive, setDragActive] = useState(false);
  const [localError, setLocalError] = useState('');
  const inputRef = useRef(null);

  const validateAndAddFiles = (newFileList) => {
    setLocalError('');
    const newFiles = Array.from(newFileList);

    // Check count limit
    if (files.length + newFiles.length > MAX_FILES) {
      setLocalError(`Maximum ${MAX_FILES} images are allowed.`);
      return;
    }

    // Validate each file
    const validFiles = [];
    for (const file of newFiles) {
      if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
        setLocalError(`File "${file.name}" is not a supported format. Only JPG, JPEG, PNG and WebP images are allowed.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        setLocalError(`File "${file.name}" exceeds the 2 MB limit (${formatFileSize(file.size)}). Each image must be 2 MB or smaller.`);
        return;
      }
      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      onFilesChange([...files, ...validFiles]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(e.dataTransfer.files);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(e.target.files);
    }
    // Reset file input value so same file can be re-uploaded if removed
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleRemoveFile = (indexToRemove) => {
    const updated = files.filter((_, idx) => idx !== indexToRemove);
    onFilesChange(updated);
    setLocalError('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="font-serif text-lg text-forest-950 flex items-center gap-2">
          <Upload className="w-4 h-4 text-forest-900" />
          <span>Upload Reference Photos or Sketches</span>
        </h3>
        <p className="text-xs text-stone-500 font-sans mt-0.5">
          Share screenshots from Pinterest, Instagram, mood boards, or sketches you have saved.
        </p>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
          dragActive
            ? 'border-forest-900 bg-forest-50/80 scale-[1.01]'
            : 'border-stone-300 bg-stone-50/60 hover:border-forest-800 hover:bg-forest-50/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-full bg-forest-900 text-gold flex items-center justify-center mb-3.5 shadow-sm">
            <Upload className="w-6 h-6" />
          </div>

          <h4 className="font-serif text-base text-forest-950 font-normal">
            Drag & drop reference images here, or <span className="text-forest-900 font-semibold underline underline-offset-4">browse files</span>
          </h4>

          <p className="text-xs text-stone-500 font-sans mt-1.5 max-w-sm mx-auto leading-relaxed">
            Maximum <strong>3 images</strong> • JPG, JPEG, PNG or WebP • Maximum <strong>2 MB per image</strong>
          </p>

          <div className="mt-3 flex items-center gap-2 text-[11px] text-stone-400 font-mono">
            <span>{files.length} of {MAX_FILES} uploaded</span>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {(localError || errors?.images) && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2.5 text-xs text-rose-700 font-sans">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{localError || errors?.images}</span>
        </div>
      )}

      {/* Uploaded File Previews Grid */}
      {files.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-sans">
            <span className="font-semibold text-forest-950">
              Attached References ({files.length} of {MAX_FILES})
            </span>
            <span className="text-stone-500">
              Total Size: {formatFileSize(files.reduce((acc, f) => acc + f.size, 0))} (Max: 6.0 MB)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {files.map((file, idx) => {
              const previewUrl = URL.createObjectURL(file);

              return (
                <div
                  key={idx}
                  className="relative group bg-white p-2.5 rounded-xl border border-stone-200 shadow-xs flex items-center gap-3 overflow-hidden"
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 rounded-lg bg-stone-100 overflow-hidden shrink-0 border border-stone-200">
                    <img
                      src={previewUrl}
                      alt={file.name}
                      className="w-full h-full object-cover"
                      onLoad={() => URL.revokeObjectURL(previewUrl)}
                    />
                  </div>

                  {/* Metadata */}
                  <div className="min-w-0 flex-1 pr-6">
                    <h5 className="text-xs font-sans font-semibold text-forest-950 truncate">
                      {file.name}
                    </h5>
                    <span className="text-[10px] font-mono text-stone-500 block mt-0.5">
                      {formatFileSize(file.size)}
                    </span>
                  </div>

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(idx);
                    }}
                    className="absolute top-2 right-2 text-stone-400 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-full transition-colors"
                    title="Remove this image"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Helpful Tip */}
      <div className="p-4 bg-[#FAF6EE] rounded-xl border border-stone-200 text-xs text-stone-600 font-sans space-y-1">
        <div className="font-semibold text-forest-950 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
          <span>Don't have sketches handy?</span>
        </div>
        <p className="leading-relaxed">
          No worries! You can skip uploading photos now and send pictures directly to our master designer on WhatsApp after submitting your idea.
        </p>
      </div>
    </div>
  );
};

export default CustomRequestStepImages;
