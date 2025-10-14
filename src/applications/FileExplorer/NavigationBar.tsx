import type { FileNode } from '../../types/filesystem.types';

interface NavigationBarProps {
  currentFolder: FileNode | undefined;
  onGoBack: () => void;
  onCreateFolder: () => void;
  onCreateFile: () => void;
  onDelete: () => void;
  onRename: () => void;
  canGoBack: boolean;
  hasSelection: boolean;
  viewMode: 'list' | 'grid';
  onViewModeChange: (mode: 'list' | 'grid') => void;
}

export const NavigationBar = ({
  currentFolder,
  onGoBack,
  onCreateFolder,
  onCreateFile,
  onDelete,
  onRename,
  canGoBack,
  hasSelection,
  viewMode,
  onViewModeChange,
}: NavigationBarProps) => {
  return (
    <div className="flex items-center gap-2 p-2 border-b border-gray-200 bg-gray-50">
      {/* Navigation Buttons */}
      <div className="flex items-center gap-1">
        <button
          onClick={onGoBack}
          disabled={!canGoBack}
          className={`p-2 rounded hover:bg-gray-200 transition-colors ${
            !canGoBack ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          title="Back"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Current Path */}
      <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-white rounded border border-gray-300">
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
        <span className="text-sm text-gray-700">{currentFolder?.name || 'root'}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onCreateFolder}
          className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors"
          title="New Folder"
        >
          📁 New Folder
        </button>
        
        <button
          onClick={onCreateFile}
          className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors"
          title="New File"
        >
          📄 New File
        </button>

        {hasSelection && (
          <>
            <button
              onClick={onRename}
              className="px-3 py-1.5 text-sm rounded hover:bg-gray-200 transition-colors"
              title="Rename"
            >
              ✏️
            </button>
            
            <button
              onClick={onDelete}
              className="px-3 py-1.5 text-sm rounded hover:bg-red-100 text-red-600 transition-colors"
              title="Delete"
            >
              🗑️
            </button>
          </>
        )}

        {/* View Mode Toggle */}
        <div className="flex border border-gray-300 rounded overflow-hidden ml-2">
          <button
            onClick={() => onViewModeChange('list')}
            className={`px-2 py-1 text-sm ${
              viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
            }`}
            title="List View"
          >
            ☰
          </button>
          <button
            onClick={() => onViewModeChange('grid')}
            className={`px-2 py-1 text-sm border-l border-gray-300 ${
              viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
            }`}
            title="Grid View"
          >
            ▦
          </button>
        </div>
      </div>
    </div>
  );
};

