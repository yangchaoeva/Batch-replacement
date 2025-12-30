import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, X } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
  accept: Record<string, string[]>;
  label: React.ReactNode;
}

export const FileUpload: React.FC<FileUploadProps> = ({ 
  onFileSelect, 
  selectedFile, 
  onClear,
  accept,
  label 
}) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple: false
  });

  if (selectedFile) {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50 rounded-2xl p-4 flex items-center justify-between shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="bg-white p-2.5 rounded-xl shadow-sm">
            <FileText className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="font-semibold text-slate-700">{selectedFile.name}</p>
            <p className="text-xs text-slate-500 font-mono">{(selectedFile.size / 1024).toFixed(1)} KB</p>
          </div>
        </div>
        <button 
          onClick={onClear}
          className="p-2 hover:bg-rose-100 rounded-full text-slate-400 hover:text-rose-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div 
      {...getRootProps()} 
      className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 group
        ${isDragActive 
          ? 'border-indigo-400 bg-indigo-50/50 scale-[1.02]' 
          : 'border-slate-300 hover:border-indigo-400 hover:bg-white/40 hover:shadow-lg'}`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <div className="bg-white/80 p-4 rounded-full shadow-md group-hover:scale-110 transition-transform duration-300">
          <UploadCloud className={`w-8 h-8 ${isDragActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'}`} />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-slate-700 group-hover:text-indigo-700 transition-colors">{label}</p>
          <p className="text-sm text-slate-500">支持拖拽或点击上传</p>
        </div>
      </div>
    </div>
  );
};
