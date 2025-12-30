import { useState } from 'react';
import type { Placeholder } from './useDocxProcessor';

export const useDataParser = (
  currentPlaceholders: Placeholder[],
  onUpdatePlaceholders: (newPlaceholders: Placeholder[]) => void
) => {
  const [isParsing, setIsParsing] = useState(false);

  const parseDataFile = async (file: File) => {
    setIsParsing(true);
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/);
      const dataMap: Record<string, string> = {};

      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;

        // Try to find colon separator (supports English and Chinese colon)
        let separatorIdx = trimmed.indexOf(':');
        if (separatorIdx === -1) {
          separatorIdx = trimmed.indexOf('：');
        }

        if (separatorIdx !== -1) {
          let key = trimmed.substring(0, separatorIdx).trim();
          let value = trimmed.substring(separatorIdx + 1).trim();

          // Handle "1→Key" format (remove leading arrow/numbers)
          if (key.includes('→')) {
            key = key.split('→').pop()?.trim() || key;
          }
          
          // Remove Markdown bold markers from value
          value = value.replace(/\*\*/g, '');

          dataMap[key] = value;
        }
      });

      // Update placeholders with parsed data
      const updatedPlaceholders = currentPlaceholders.map(p => {
        // Try direct match
        if (dataMap[p.key]) {
          return { ...p, value: dataMap[p.key] };
        }
        // If no direct match, check for mapping scenarios (e.g. "工程名称" vs "项目名称")
        // Simple heuristic: check if any data key is contained in placeholder key or vice versa
        // For MVP, we stick to exact match or user manual correction.
        return p;
      });

      onUpdatePlaceholders(updatedPlaceholders);
      alert(`成功导入数据，更新了 ${Object.keys(dataMap).length} 个字段`);

    } catch (error) {
      console.error('Error parsing data file:', error);
      alert('解析数据文件失败');
    } finally {
      setIsParsing(false);
    }
  };

  return {
    parseDataFile,
    isParsing
  };
};
