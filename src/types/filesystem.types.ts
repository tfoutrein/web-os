export type FileNodeType = 'file' | 'folder';

export interface FileNode {
  id: string;
  name: string;
  type: FileNodeType;
  parentId: string | null;
  content?: string;
  size?: number;
  createdAt: Date;
  modifiedAt: Date;
  metadata?: Record<string, any>;
}

export interface FileSystem {
  nodes: Record<string, FileNode>;
  rootId: string;
}

