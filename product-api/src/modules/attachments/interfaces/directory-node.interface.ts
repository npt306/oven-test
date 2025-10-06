export interface FileNode {
  path: string;
  filename: string;
  extension: string;
}

export interface DirectoryNode {
  [key: string]: DirectoryNode | FileNode;
}