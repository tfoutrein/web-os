import type { StateCreator } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { OSStore, FileSystemState, FileSystemActions } from '../types';
import type { FileNode } from '../../types/filesystem.types';

const createInitialFileSystem = () => {
  const rootId = uuidv4();
  const now = new Date();

  const rootNode: FileNode = {
    id: rootId,
    name: 'root',
    type: 'folder',
    parentId: null,
    createdAt: now,
    modifiedAt: now,
  };

  // Create default folders
  const documentsId = uuidv4();
  const imagesId = uuidv4();
  const musicId = uuidv4();
  const videosId = uuidv4();
  
  // Welcome file
  const welcomeId = uuidv4();
  const aboutId = uuidv4();

  const nodes: Record<string, FileNode> = {
    [rootId]: rootNode,
    
    // Folders
    [documentsId]: {
      id: documentsId,
      name: 'Documents',
      type: 'folder',
      parentId: rootId,
      createdAt: now,
      modifiedAt: now,
    },
    [imagesId]: {
      id: imagesId,
      name: 'Images',
      type: 'folder',
      parentId: rootId,
      createdAt: now,
      modifiedAt: now,
    },
    [musicId]: {
      id: musicId,
      name: 'Music',
      type: 'folder',
      parentId: rootId,
      createdAt: now,
      modifiedAt: now,
    },
    [videosId]: {
      id: videosId,
      name: 'Videos',
      type: 'folder',
      parentId: rootId,
      createdAt: now,
      modifiedAt: now,
    },
    
    // Welcome files
    [welcomeId]: {
      id: welcomeId,
      name: 'Welcome.txt',
      type: 'file',
      parentId: documentsId,
      content: 'Welcome to Web OS!\n\nThis is your file system. You can:\n- Create folders and files\n- Navigate through directories\n- Rename and delete items\n\nEnjoy your Web OS experience!',
      size: 150,
      createdAt: now,
      modifiedAt: now,
    },
    [aboutId]: {
      id: aboutId,
      name: 'About.md',
      type: 'file',
      parentId: documentsId,
      content: '# Web OS\n\nA complete operating system running in your browser!\n\n## Features\n- Window Management\n- File System\n- Multiple Applications\n- And more!',
      size: 120,
      createdAt: now,
      modifiedAt: now,
    },
  };

  return {
    nodes,
    rootId,
  };
};

export const createFilesSlice: StateCreator<
  OSStore,
  [],
  [],
  FileSystemState & FileSystemActions
> = (set, get) => ({
  fileSystem: createInitialFileSystem(),

  createFile: (parentId: string, name: string, content?: string) => {
    const fileId = uuidv4();
    const now = new Date();

    const newFile: FileNode = {
      id: fileId,
      name,
      type: 'file',
      parentId,
      content: content || '',
      size: content?.length || 0,
      createdAt: now,
      modifiedAt: now,
    };

    set((state) => ({
      fileSystem: {
        ...state.fileSystem,
        nodes: {
          ...state.fileSystem.nodes,
          [fileId]: newFile,
        },
      },
    }));

    return fileId;
  },

  createFolder: (parentId: string, name: string) => {
    const folderId = uuidv4();
    const now = new Date();

    const newFolder: FileNode = {
      id: folderId,
      name,
      type: 'folder',
      parentId,
      createdAt: now,
      modifiedAt: now,
    };

    set((state) => ({
      fileSystem: {
        ...state.fileSystem,
        nodes: {
          ...state.fileSystem.nodes,
          [folderId]: newFolder,
        },
      },
    }));

    return folderId;
  },

  deleteNode: (nodeId: string) => {
    set((state) => {
      const newNodes = { ...state.fileSystem.nodes };
      delete newNodes[nodeId];

      // Also delete children
      Object.values(newNodes).forEach((node) => {
        if (node.parentId === nodeId) {
          delete newNodes[node.id];
        }
      });

      return {
        fileSystem: {
          ...state.fileSystem,
          nodes: newNodes,
        },
      };
    });
  },

  renameNode: (nodeId: string, newName: string) => {
    set((state) => {
      const node = state.fileSystem.nodes[nodeId];
      if (!node) return state;

      return {
        fileSystem: {
          ...state.fileSystem,
          nodes: {
            ...state.fileSystem.nodes,
            [nodeId]: {
              ...node,
              name: newName,
              modifiedAt: new Date(),
            },
          },
        },
      };
    });
  },

  updateFileContent: (fileId: string, content: string) => {
    set((state) => {
      const node = state.fileSystem.nodes[fileId];
      if (!node || node.type !== 'file') return state;

      return {
        fileSystem: {
          ...state.fileSystem,
          nodes: {
            ...state.fileSystem.nodes,
            [fileId]: {
              ...node,
              content,
              size: content.length,
              modifiedAt: new Date(),
            },
          },
        },
      };
    });
  },

  getNode: (nodeId: string) => {
    return get().fileSystem.nodes[nodeId];
  },

  getChildren: (parentId: string) => {
    return Object.values(get().fileSystem.nodes).filter(
      (node) => node.parentId === parentId
    );
  },
});

