import { Injectable } from '@nestjs/common';
import { TreeNode } from './utils/tree-node';
import { FileMeta } from './interfaces';
import * as pathModule from 'path';
import * as fs from 'fs';

@Injectable()
export class AttachmentsService {
  private productTrees: Record<string, TreeNode> = {};

  upload(productId: string, file: Express.Multer.File, relPath: string) {
    const fullDir = pathModule.join('uploads', productId, relPath ?? '');
    fs.mkdirSync(fullDir, { recursive: true });
    const filePath = pathModule.join(fullDir, file.originalname);
    fs.writeFileSync(filePath, file.buffer);

    const ext = pathModule.extname(file.originalname);
    const meta: FileMeta = {
      path: pathModule.join(relPath ?? '', file.originalname),
      filename: file.originalname,
      extension: ext,
      size: file.size,
      mime: file.mimetype,
      uploadedAt: new Date().toISOString(),
    };
    if (!this.productTrees[productId]) {
      this.productTrees[productId] = new TreeNode(
        productId,
        productId,
      );
    }
    const node = this.productTrees[productId].getOrCreateFolderByPath(
      relPath ?? '',
    );
    node.files.put(file.originalname, meta);

    return node.toJson(meta.path);
  }
}
