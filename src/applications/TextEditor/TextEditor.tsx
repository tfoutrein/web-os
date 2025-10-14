import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ApplicationProps } from '../../types/application.types';
import { useOSStore } from '../../store';

export const TextEditor = ({ windowId }: ApplicationProps) => {
  const window = useOSStore((state) => state.windows.find((w) => w.id === windowId));
  const fileId = window?.metadata?.fileId as string | undefined;
  
  const fileSystem = useOSStore((state) => state.fileSystem);
  
  // Memoize file to avoid re-renders
  const file = useMemo(() => {
    return fileId ? fileSystem.nodes[fileId] : null;
  }, [fileSystem.nodes, fileId]);
  
  const [content, setContent] = useState('');
  const [savedContent, setSavedContent] = useState('');
  const [loadedFileId, setLoadedFileId] = useState<string | null>(null);

  // Load file content when fileId changes
  useEffect(() => {
    if (file && file.type === 'file' && fileId !== loadedFileId) {
      const fileContent = file.content || '';
      setContent(fileContent);
      setSavedContent(fileContent);
      setLoadedFileId(fileId || null);
      console.log('Loaded file:', file.name, 'with', fileContent.length, 'characters');
    }
  }, [file, fileId, loadedFileId]);

  const hasChanges = content !== savedContent;

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleSave = useCallback(() => {
    if (fileId && hasChanges) {
      console.log('Saving file:', fileId, 'with content length:', content.length);
      useOSStore.getState().updateFileContent(fileId, content);
      setSavedContent(content);
      console.log('File saved successfully!');
    }
  }, [fileId, hasChanges, content]);

  // Keyboard shortcut Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleSave]);

  const fileName = file?.name || 'Untitled';
  const lines = content.split('\n').length;
  const chars = content.length;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📄</span>
          <span className={`font-medium ${hasChanges ? 'text-orange-600' : ''}`}>
            {fileName}
            {hasChanges && ' *'}
          </span>
        </div>

        <button
          onClick={handleSave}
          disabled={!hasChanges}
          className={`px-4 py-1.5 text-sm rounded transition-colors ${
            hasChanges
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          title="Save (Ctrl+S)"
        >
          💾 Save
        </button>
      </div>

      {/* Editor */}
      <textarea
        value={content}
        onChange={handleContentChange}
        className="flex-1 w-full p-4 font-mono text-sm resize-none outline-none"
        placeholder="Start typing..."
        spellCheck={false}
      />

      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-1 text-xs text-gray-600 border-t border-gray-200 bg-gray-50">
        <div>
          {file ? `${file.name}` : 'New File'}
        </div>
        <div className="flex items-center gap-4">
          <span>{lines} lines</span>
          <span>{chars} characters</span>
          {hasChanges && <span className="text-orange-600">● Unsaved changes</span>}
        </div>
      </div>
    </div>
  );
};

