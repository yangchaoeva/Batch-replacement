import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';

interface Placeholder {
  key: string;
  value: string;
}

interface DataFormProps {
  placeholders: Placeholder[];
  onValueChange: (key: string, value: string) => void;
  onClearAll: () => void;
}

export const DataForm: React.FC<DataFormProps> = ({ 
  placeholders, 
  onValueChange,
  onClearAll
}) => {
  if (placeholders.length === 0) {
    return (
      <div className="text-center py-20 text-slate-400">
        <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md shadow-sm">
          <Edit3 className="w-8 h-8 text-slate-300" />
        </div>
        <p className="font-medium">暂无占位符</p>
        <p className="text-sm mt-2 opacity-70">请先上传包含红色文字或 {'{{key}}'} 的 DOCX 模板</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-white/20 flex justify-between items-center bg-white/10 backdrop-blur-md">
        <h3 className="font-bold text-slate-700 flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-indigo-500" />
          <div className="flex flex-col">
            <span className="leading-tight">填写替换内容</span>
            <span className="text-[10px] text-slate-400 font-normal uppercase tracking-wider">Fill Content</span>
          </div>
        </h3>
        <button 
          onClick={onClearAll}
          className="text-sm text-rose-500 hover:text-rose-600 flex items-center gap-1.5 px-3 py-1.5 hover:bg-rose-50/50 rounded-lg transition-all duration-200"
        >
          <Trash2 className="w-4 h-4" />
          <span>清空 / Clear</span>
        </button>
      </div>
      <div className="p-6 grid gap-6 max-h-[600px] overflow-y-auto custom-scrollbar">
        {placeholders.map((p) => (
          <div key={p.key} className="group">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block ml-1 group-focus-within:text-indigo-500 transition-colors">
              {p.key}
            </label>
            <input
              type="text"
              value={p.value}
              onChange={(e) => onValueChange(p.key, e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-slate-700 placeholder-slate-400 outline-none shadow-sm"
              placeholder={`请输入 ${p.key} 的值...`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
