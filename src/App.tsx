import { FileUpload } from './components/FileUpload';
import { DataForm } from './components/DataForm';
import { useDocxProcessor } from './hooks/useDocxProcessor';
import { useDataParser } from './hooks/useDataParser';
import { Download, RefreshCw, Sparkles } from 'lucide-react';

function App() {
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
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-2 rounded-xl shadow-lg shadow-blue-500/30">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-800 tracking-tight">
              文档批量替换工具
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 bg-white/30 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-md hidden sm:flex">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>纯前端处理 · 数据离线安全</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Template Upload & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:bg-white/50">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-3 text-slate-700">
                <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner">1</span>
                上传模板
              </h2>
              <FileUpload 
                label="上传 DOCX 模板文件"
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
                <h2 className="text-lg font-bold mb-6 flex items-center gap-3 text-slate-700">
                  <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner">2</span>
                  数据导入 (可选)
                </h2>
                <div className="space-y-4">
                  <FileUpload
                    label="导入数据文件 (.md / .txt)"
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
                  下载生成文档
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Form & Data */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl h-full min-h-[600px] flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl">
               <div className="p-6 border-b border-white/20 bg-white/10 backdrop-blur-md">
                  <h2 className="text-lg font-bold flex items-center gap-3 text-slate-700">
                    <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center text-sm font-bold shadow-inner">3</span>
                    填写替换内容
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
