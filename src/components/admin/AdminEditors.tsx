import { Upload } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { portfolioApi } from '@/src/lib/api';

export function ImageUploaderField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await portfolioApi.uploadAsset(file);
      onChange(res.url);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[#141413]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/src/assets/images/... or https://..."
          className="flex-1 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-xs text-[#141413] focus:outline-none focus:border-[var(--accent)]"
        />
        <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] hover:border-[var(--accent)] text-xs font-medium text-[#141413] cursor-pointer whitespace-nowrap shrink-0">
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFile}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}

export function InputField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  required = false,
}: {
  label: string;
  value: string | number;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#141413] mb-1">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)]"
      />
    </div>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder = '',
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#141413] mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] px-3 py-2 text-sm text-[#141413] focus:outline-none focus:border-[var(--accent)] resize-y"
      />
    </div>
  );
}
