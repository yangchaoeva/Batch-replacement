import { useState, useCallback } from 'react';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { saveAs } from 'file-saver';

export interface Placeholder {
  key: string;
  value: string;
}

export const useDocxProcessor = () => {
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [placeholders, setPlaceholders] = useState<Placeholder[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Helper to check if a Run Node is Red
  const isRedRun = (runNode: Element): boolean => {
    const rPr = runNode.getElementsByTagName('w:rPr')[0];
    if (!rPr) return false;
    
    const color = rPr.getElementsByTagName('w:color')[0];
    if (!color) return false;
    
    const val = color.getAttribute('w:val');
    return val === 'FF0000' || val === 'red';
  };

  const extractPlaceholders = async (file: File) => {
    setIsProcessing(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const zip = new PizZip(arrayBuffer);
      const xmlContent = zip.files['word/document.xml'].asText();

      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlContent, "application/xml");
      const foundKeys = new Set<string>();

      // 1. Standard {{key}} extraction
      const fullText = xmlDoc.documentElement.textContent || "";
      const mustacheRegex = /{{(.*?)}}/g;
      let match;
      while ((match = mustacheRegex.exec(fullText)) !== null) {
        foundKeys.add(match[1].trim());
      }

      // 2. Red Text Extraction
      const paragraphs = xmlDoc.getElementsByTagName('w:p');
      for (let i = 0; i < paragraphs.length; i++) {
        const p = paragraphs[i];
        const runs = p.getElementsByTagName('w:r');
        let currentRedText = "";
        
        for (let j = 0; j < runs.length; j++) {
          const run = runs[j];
          const textNode = run.getElementsByTagName('w:t')[0];
          
          if (isRedRun(run) && textNode) {
            currentRedText += textNode.textContent || "";
          } else {
            if (currentRedText.trim()) foundKeys.add(currentRedText.trim());
            currentRedText = "";
          }
        }
        if (currentRedText.trim()) foundKeys.add(currentRedText.trim());
      }

      const newPlaceholders = Array.from(foundKeys)
        .filter(k => k)
        .map(key => ({ key, value: '' }));
      
      setPlaceholders(newPlaceholders);
      setTemplateFile(file);
    } catch (error) {
      console.error('Error parsing docx:', error);
      alert('解析模板失败，请确保是有效的 DOCX 文件');
    } finally {
      setIsProcessing(false);
    }
  };

  const updatePlaceholderValue = (key: string, value: string) => {
    setPlaceholders(prev => 
      prev.map(p => p.key === key ? { ...p, value } : p)
    );
  };

  const generateBlob = async (): Promise<Blob | null> => {
    if (!templateFile) return null;

    try {
      const arrayBuffer = await templateFile.arrayBuffer();
      const zip = new PizZip(arrayBuffer);
      
      // 1. Manual XML Replacement for Red Text
      const xmlContent = zip.files['word/document.xml'].asText();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlContent, "application/xml");
      
      const paragraphs = xmlDoc.getElementsByTagName('w:p');
      const placeholdersMap = new Map(placeholders.map(p => [p.key, p.value]));

      for (let i = 0; i < paragraphs.length; i++) {
        const p = paragraphs[i];
        const runs = Array.from(p.getElementsByTagName('w:r'));
        
        let redGroup: Element[] = [];
        let redTextBuffer = "";

        const processGroup = () => {
          if (redGroup.length > 0) {
            const key = redTextBuffer.trim();
            if (placeholdersMap.has(key) && placeholdersMap.get(key)) {
              const newValue = placeholdersMap.get(key)!;
              
              const firstRun = redGroup[0];
              const tNode = firstRun.getElementsByTagName('w:t')[0];
              if (tNode) {
                tNode.textContent = newValue;
              }

              for (let k = 1; k < redGroup.length; k++) {
                const r = redGroup[k];
                const t = r.getElementsByTagName('w:t')[0];
                if (t) t.textContent = "";
              }
            }
          }
          redGroup = [];
          redTextBuffer = "";
        };

        for (let j = 0; j < runs.length; j++) {
          const run = runs[j];
          const textNode = run.getElementsByTagName('w:t')[0];
          
          if (isRedRun(run) && textNode) {
            redGroup.push(run);
            redTextBuffer += textNode.textContent || "";
          } else {
            processGroup();
          }
        }
        processGroup();
      }

      const serializer = new XMLSerializer();
      const newXmlContent = serializer.serializeToString(xmlDoc);
      zip.file('word/document.xml', newXmlContent);

      // 2. Run Docxtemplater
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      const data: Record<string, string> = {};
      placeholders.forEach(p => {
        data[p.key] = p.value;
      });

      doc.render(data);

      return doc.getZip().generate({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });
    } catch (error) {
      console.error('Error generating doc:', error);
      alert('生成文档失败: ' + (error instanceof Error ? error.message : String(error)));
      return null;
    }
  };

  const downloadDoc = async () => {
    const blob = await generateBlob();
    if (blob && templateFile) {
      saveAs(blob, `generated_${templateFile.name}`);
    }
  };

  const clearAll = useCallback(() => {
    setTemplateFile(null);
    setPlaceholders([]);
  }, []);

  const clearValues = useCallback(() => {
    setPlaceholders(prev => prev.map(p => ({ ...p, value: '' })));
  }, []);

  return {
    templateFile,
    placeholders,
    isProcessing,
    extractPlaceholders,
    updatePlaceholderValue,
    downloadDoc,
    clearAll,
    clearValues,
    setPlaceholders
  };
};
