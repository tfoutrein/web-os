import { useState, useMemo } from 'react';
import type { ApplicationProps } from '../../types/application.types';
import { useOSStore } from '../../store';
import { NavigationBar } from './NavigationBar';
import { FileList } from './FileList';

export const FileExplorer = (_props: ApplicationProps) => {
  const fileSystem = useOSStore((state) => state.fileSystem);
  const [currentFolderId, setCurrentFolderId] = useState(fileSystem.rootId);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Get current folder
  const currentFolder = useMemo(() => {
    return fileSystem.nodes[currentFolderId];
  }, [fileSystem.nodes, currentFolderId]);

  // Get children - memoized to avoid infinite loop
  const children = useMemo(() => {
    return Object.values(fileSystem.nodes).filter(
      (node) => node.parentId === currentFolderId
    );
  }, [fileSystem.nodes, currentFolderId]);

  const handleItemOpen = (itemId: string) => {
    const item = fileSystem.nodes[itemId];
    
    if (item.type === 'folder') {
      setCurrentFolderId(itemId);
      setSelectedItems([]);
    } else if (item.type === 'file') {
      // Open with text editor for supported extensions
      const ext = item.name.split('.').pop()?.toLowerCase();
      const textExtensions = ['txt', 'md', 'js', 'ts', 'jsx', 'tsx', 'json', 'html', 'css', 'xml', 'log'];
      
      if (textExtensions.includes(ext || '')) {
        useOSStore.getState().openWindow({
          appId: 'text-editor',
          metadata: { fileId: itemId },
        });
      }
    }
  };

  const handleGoBack = () => {
    if (currentFolder?.parentId) {
      setCurrentFolderId(currentFolder.parentId);
      setSelectedItems([]);
    }
  };

  const handleItemSelect = (itemId: string, multiSelect: boolean) => {
    if (multiSelect) {
      setSelectedItems((prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      );
    } else {
      setSelectedItems([itemId]);
    }
  };

  const handleCreateFolder = () => {
    const name = prompt('Enter folder name:');
    if (name) {
      useOSStore.getState().createFolder(currentFolderId, name);
    }
  };

  const handleCreateFile = () => {
    const name = prompt('Enter file name (e.g. myfile.txt):');
    if (name && name.trim()) {
      const fileId = useOSStore.getState().createFile(currentFolderId, name.trim(), '');
      console.log('File created with ID:', fileId);
      
      // Force a refresh by waiting a bit
      setTimeout(() => {
        // Open the new file in text editor
        const ext = name.split('.').pop()?.toLowerCase();
        const textExtensions = ['txt', 'md', 'js', 'ts', 'jsx', 'tsx', 'json', 'html', 'css', 'xml', 'log'];
        
        if (textExtensions.includes(ext || '')) {
          useOSStore.getState().openWindow({
            appId: 'text-editor',
            metadata: { fileId },
            title: name,
          });
        }
      }, 100);
    }
  };

  const handleDelete = () => {
    if (selectedItems.length === 0) return;
    
    const confirmed = confirm(`Delete ${selectedItems.length} item(s)?`);
    if (confirmed) {
      selectedItems.forEach((id) => {
        useOSStore.getState().deleteNode(id);
      });
      setSelectedItems([]);
    }
  };

  const handleRename = () => {
    if (selectedItems.length !== 1) return;
    
    const node = useOSStore.getState().getNode(selectedItems[0]);
    if (!node) return;
    
    const newName = prompt('Enter new name:', node.name);
    if (newName && newName !== node.name) {
      useOSStore.getState().renameNode(selectedItems[0], newName);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Navigation Bar */}
      <NavigationBar
        currentFolder={currentFolder}
        onGoBack={handleGoBack}
        onCreateFolder={handleCreateFolder}
        onCreateFile={handleCreateFile}
        onDelete={handleDelete}
        onRename={handleRename}
        canGoBack={!!currentFolder?.parentId}
        hasSelection={selectedItems.length > 0}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* File List */}
      <FileList
        items={children}
        selectedItems={selectedItems}
        viewMode={viewMode}
        onItemSelect={handleItemSelect}
        onItemOpen={handleItemOpen}
      />
    </div>
  );
};

