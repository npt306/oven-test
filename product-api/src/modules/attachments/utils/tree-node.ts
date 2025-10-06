import { HashMap } from '../../../utils/hashmap';
import { FileMeta, DirectoryNode, FileNode } from '../interfaces';

const MAX_FOLDER_DEPTH = 10;

export class TreeNode {
  files: HashMap<string, FileMeta>;
  folders: TreeNode[];
  path: string;
  name: string;
  type: 'file' | 'folder';

  constructor(name: string, path: string, type: 'file' | 'folder' = 'folder') {
    this.name = name;
    this.path = path;
    this.files = new HashMap<string, FileMeta>();
    this.folders = [];
    this.type = type;
  }

  getOrCreateFolderByPath(path: string) {
    const parts = path
      .split(/\\|\//)
      .filter(Boolean)
      .slice(0, MAX_FOLDER_DEPTH);
    let node: TreeNode = this;
    let currPath = this.path;
    for (const part of parts) {
      currPath = currPath ? require('path').join(currPath, part) : part;
      let folder = node.folders.find((f) => f.name === part);
      if (!folder) {
        folder = new TreeNode(part, currPath, 'folder');
        node.folders.push(folder);
      }
      node = folder;
    }
    return node;
  }

  toJson(filePath: string): DirectoryNode {
    const path = require('path');
    const parts = filePath
      .split(/\\|\//)
      .filter(Boolean)
      .slice(0, MAX_FOLDER_DEPTH);

    if (parts.length === 0) {
      return {};
    }

    const fileName = parts[parts.length - 1];
    const extension = path.extname(fileName).slice(1);

    let result: DirectoryNode | FileNode = {
      path: filePath,
      filename: fileName,
      extension: extension,
    };

    for (let i = parts.length - 1; i >= 0; i--) {
      const partName = parts[i];

      if (i === parts.length - 1) {
        result = {
          [partName]: result,
        };
      } else {
        result = {
          [partName]: result,
        };
      }
    }

    return result as DirectoryNode;
  }
}
