import type { FileNode } from '../../types/filesystem.types';

interface FileItemProps {
  item: FileNode;
  isSelected: boolean;
  viewMode: 'list' | 'grid';
  onSelect: (multiSelect: boolean) => void;
  onOpen: () => void;
}

const getFileIcon = (item: FileNode): string => {
  if (item.type === 'folder') return '📁';
  
  const ext = item.name.split('.').pop()?.toLowerCase();
  const icons: Record<string, string> = {
    txt: '📄',
    md: '📝',
    js: '💛',
    ts: '💙',
    json: '📋',
    html: '🌐',
    css: '🎨',
    png: '🖼️',
    jpg: '🖼️',
    jpeg: '🖼️',
    gif: '🖼️',
    mp3: '🎵',
    mp4: '🎬',
    pdf: '📕',
    zip: '📦',
  };
  
  return icons[ext || ''] || '📄';
};

const formatSize = (bytes: number | undefined): string => {
  if (!bytes) return '--';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const FileItem = ({
  item,
  isSelected,
  viewMode,
  onSelect,
  onOpen,
}: FileItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    onSelect(e.ctrlKey || e.metaKey);
  };

  const handleDoubleClick = () => {
    onOpen();
  };

  if (viewMode === 'list') {
    return (
      <tr
        className={`cursor-pointer hover:bg-gray-50 transition-colors ${
          isSelected ? 'bg-blue-50' : ''
        }`}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        <td className="p-2 flex items-center gap-2">
          <span className="text-2xl">{getFileIcon(item)}</span>
          <span className="text-sm">{item.name}</span>
        </td>
        <td className="p-2 text-sm text-gray-600">
          {item.type === 'folder' ? 'Folder' : 'File'}
        </td>
        <td className="p-2 text-sm text-gray-600">
          {formatSize(item.size)}
        </td>
        <td className="p-2 text-sm text-gray-600">
          {formatDate(item.modifiedAt)}
        </td>
      </tr>
    );
  }

  // Grid View
  return (
    <div
      className={`flex flex-col items-center gap-2 p-4 rounded-lg cursor-pointer transition-colors ${
        isSelected ? 'bg-blue-50 ring-2 ring-blue-500' : 'hover:bg-gray-50'
      }`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      <span className="text-5xl">{getFileIcon(item)}</span>
      <span className="text-sm text-center break-words max-w-full">{item.name}</span>
    </div>
  );
};

