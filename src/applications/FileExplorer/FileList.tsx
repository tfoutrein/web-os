import type { FileNode } from '../../types/filesystem.types';
import { FileItem } from './FileItem';

interface FileListProps {
  items: FileNode[];
  selectedItems: string[];
  viewMode: 'list' | 'grid';
  onItemSelect: (itemId: string, multiSelect: boolean) => void;
  onItemOpen: (itemId: string) => void;
}

export const FileList = ({
  items,
  selectedItems,
  viewMode,
  onItemSelect,
  onItemOpen,
}: FileListProps) => {
  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          <p>This folder is empty</p>
        </div>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
            <tr className="text-left text-sm text-gray-600">
              <th className="p-2 font-medium">Name</th>
              <th className="p-2 font-medium w-24">Type</th>
              <th className="p-2 font-medium w-32">Size</th>
              <th className="p-2 font-medium w-40">Modified</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <FileItem
                key={item.id}
                item={item}
                isSelected={selectedItems.includes(item.id)}
                viewMode="list"
                onSelect={(multiSelect) => onItemSelect(item.id, multiSelect)}
                onOpen={() => item.type === 'folder' && onItemOpen(item.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Grid View
  return (
    <div className="flex-1 overflow-auto p-4">
      <div className="grid grid-cols-4 gap-4">
        {items.map((item) => (
          <FileItem
            key={item.id}
            item={item}
            isSelected={selectedItems.includes(item.id)}
            viewMode="grid"
            onSelect={(multiSelect) => onItemSelect(item.id, multiSelect)}
            onOpen={() => item.type === 'folder' && onItemOpen(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

