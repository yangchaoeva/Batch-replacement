import React from 'react';
import { BookOpen, FileText, Edit3, Download, X, CheckCircle } from 'lucide-react';

interface UserGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserGuide: React.FC<UserGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 border border-white/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200/60 flex items-center justify-between bg-white/50">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <span className="font-sans">User Guide</span>
            <span className="text-slate-400 text-sm font-normal">使用指南</span>
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-white/40 p-6 rounded-2xl border border-white/20 hover:bg-white/60 transition-colors group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold shadow-sm group-hover:scale-110 transition-transform">1</div>
                <div>
                  <h4 className="font-bold text-lg text-slate-700">Prepare Template</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">准备模板</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                请准备 DOCX 格式的模板文件，支持两种占位符格式：
              </p>
              <ul className="text-sm text-slate-500 space-y-3 ml-1">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span><strong>双花括号：</strong><br/><code className="bg-white px-1.5 py-0.5 rounded text-indigo-600 font-mono text-xs border border-indigo-100 mt-1 inline-block">{'{{变量名}}'}</code></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                  <span><strong>红色文字：</strong><br/><span className="text-rose-500 font-bold mt-1 inline-block">纯红色 (#FF0000)</span></span>
                </li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="bg-white/40 p-6 rounded-2xl border border-white/20 hover:bg-white/60 transition-colors group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-lg font-bold shadow-sm group-hover:scale-110 transition-transform">2</div>
                <div>
                  <h4 className="font-bold text-lg text-slate-700">Fill Data</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">填写数据</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                上传模板后，系统自动识别占位符。您可以通过以下方式填写：
              </p>
              <div className="space-y-3">
                <div className="bg-white/50 p-3 rounded-xl border border-white/30 flex gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                    <Edit3 className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 text-sm">手动输入</p>
                    <p className="text-xs text-slate-500">直接在表单中填写内容</p>
                  </div>
                </div>
                <div className="bg-white/50 p-3 rounded-xl border border-white/30 flex gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                    <FileText className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-700 text-sm">批量导入</p>
                    <p className="text-xs text-slate-500">上传 .txt/.md (Key: Value)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white/40 p-6 rounded-2xl border border-white/20 hover:bg-white/60 transition-colors group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-lg font-bold shadow-sm group-hover:scale-110 transition-transform">3</div>
                <div>
                  <h4 className="font-bold text-lg text-slate-700">Download</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">生成下载</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                确认内容无误后，点击“下载生成文档”按钮即可获取文件。
              </p>
              <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex gap-3 items-start">
                <Download className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div className="text-xs text-green-800">
                  <p className="font-bold mb-1">数据安全承诺</p>
                  <p>本工具为纯前端应用，所有处理均在本地进行，您的数据不会上传至任何服务器。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-200/60 bg-slate-50/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition-colors shadow-lg shadow-slate-200"
          >
            开始使用
          </button>
        </div>
      </div>
    </div>
  );
};
