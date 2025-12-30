import { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { DataForm } from './components/DataForm';
import { UserGuide } from './components/UserGuide';
import { useDocxProcessor } from './hooks/useDocxProcessor';
import { useDataParser } from './hooks/useDataParser';
import { Download, RefreshCw, Sparkles, HelpCircle } from 'lucide-react';

function App() {
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const {
    templateFile,
    placeholders,
    extractPlaceholders,
    updatePlaceholderValue,
    downloadDoc,
    clearAll,
    clearValues,
    setPlaceholders
  } = useDocxProcessor();

  const { parseDataFile } = useDataParser(placeholders, setPlaceholders);

  return (
    <div className="min-h-screen text-slate-800 font-sans relative">
      <div className="mesh-bg" />
      
      {/* 悬浮玻璃顶栏 */}
      <header className="sticky top-4 z-50 px-4 mb-8">
        <div className="max-w-6xl mx-auto glass-panel rounded-2xl h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-2.5 rounded-xl shadow-lg shadow-indigo-500/30 transform transition-transform hover:scale-105">
              <RefreshCw className="w-6 h-6 animate-[spin_10s_linear_infinite]" />
            </div>
            <div>
              <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight font-sans">
                FlashFill
              </h1>
              <p className="text-xs font-bold text-indigo-500/80 tracking-widest uppercase scale-90 origin-left">闪填 · 智能文档替换</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="./samples/template.docx"
              download
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full border border-indigo-200 transition-all hover:shadow-md active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>下载演示模板</span>
            </a>
            <a
              href="./samples/data.md"
              download
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-full border border-white/20 transition-all hover:shadow-md active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>下载演示数据</span>
            </a>
            <button
              onClick={() => setIsGuideOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-full border border-white/20 transition-all hover:shadow-md active:scale-95"
            >
              <HelpCircle className="w-4 h-4" />
              <span>使用指南</span>
            </button>
          </div>
        </div>
      </header>

      <UserGuide isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Template Upload & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:bg-white/50">
              <h2 className="mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner shrink-0">1</span>
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-slate-700 leading-tight">上传模板</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upload Template</span>
                </div>
              </h2>
              <FileUpload 
                label={
                  <>
                    上传 DOCX 模板文件
                    <span className="block text-xs font-normal text-slate-400 mt-1">Upload DOCX Template</span>
                  </>
                }
                accept={{
                  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
                }}
                onFileSelect={extractPlaceholders}
                selectedFile={templateFile}
                onClear={clearAll}
              />
              <p className="text-xs text-slate-500 mt-4 leading-relaxed bg-white/30 p-3 rounded-xl border border-white/20">
                支持识别 <span className="font-mono font-bold text-rose-500">红色文字</span> 和 <span className="font-mono font-bold text-indigo-600">{`{{占位符}}`}</span>
              </p>
            </div>

            {templateFile && (
              <div className="glass-panel p-8 rounded-3xl animate-in fade-in slide-in-from-bottom-8 duration-700 hover:shadow-2xl hover:bg-white/50">
                <h2 className="mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner shrink-0">2</span>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-700 leading-tight">数据导入 (可选)</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Import Data (Optional)</span>
                  </div>
                </h2>
                <div className="space-y-4">
                  <FileUpload
                    label={
                      <>
                        导入数据文件 (.md / .txt)
                        <span className="block text-xs font-normal text-slate-400 mt-1">Import Data File</span>
                      </>
                    }
                    accept={{
                      'text/markdown': ['.md'],
                      'text/plain': ['.txt']
                    }}
                    onFileSelect={(file) => parseDataFile(file)}
                    selectedFile={null}
                    onClear={() => {}}
                  />
                  <p className="text-xs text-slate-500 pl-1">
                    格式支持：<code className="bg-white/50 border border-white/30 px-1.5 py-0.5 rounded text-indigo-600 font-mono">Key: Value</code>
                  </p>
                </div>
              </div>
            )}
            
            {templateFile && (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                <button
                  onClick={downloadDoc}
                  className="w-full py-4 glass-button rounded-2xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 group"
                >
                  <Download className="w-6 h-6 group-hover:animate-bounce" />
                  <div className="flex flex-col items-start text-left">
                    <span className="leading-tight">下载生成文档</span>
                    <span className="text-[10px] opacity-80 uppercase tracking-wider font-medium">Download Document</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Form & Data */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl h-full min-h-[600px] flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl">
               <div className="p-6 border-b border-white/20 bg-white/10 backdrop-blur-md">
                  <h2 className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner shrink-0">3</span>
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-slate-700 leading-tight">填写替换内容</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fill Replacement Content</span>
                    </div>
                  </h2>
               </div>
               
               <div className="flex-1 bg-white/20 backdrop-blur-sm">
                 <DataForm 
                    placeholders={placeholders}
                    onValueChange={updatePlaceholderValue}
                    onClearAll={clearValues}
                  />
               </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
