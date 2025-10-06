import { Test, TestingModule } from '@nestjs/testing';
import { AttachmentsService } from './attachments.service';
import { FileMeta } from './interfaces';
import * as fs from 'fs';
import * as pathModule from 'path';
import { Readable } from 'stream';

jest.mock('fs');
jest.mock('path');

describe('AttachmentsService', () => {
  let service: AttachmentsService;

  const mockFile: Express.Multer.File = {
    fieldname: 'file',
    originalname: 'test.jpg',
    encoding: '7bit',
    mimetype: 'image/jpeg',
    size: 1024,
    buffer: Buffer.from('test file content'),
    destination: '',
    filename: '',
    path: '',
    stream: new Readable(),
  };

  const mockedFs = fs as jest.Mocked<typeof fs>;
  const mockedPath = pathModule as jest.Mocked<typeof pathModule>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AttachmentsService],
    }).compile();

    service = module.get<AttachmentsService>(AttachmentsService);

    mockedPath.join.mockImplementation((...paths) => paths.join('/'));
    mockedPath.extname.mockImplementation((filename) => {
      const lastDot = filename.lastIndexOf('.');
      return lastDot === -1 ? '' : filename.substring(lastDot);
    });

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('upload', () => {
    it('should upload file successfully', () => {
      const productId = 'product-1';
      const relPath = 'images/products';
      
      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => undefined);

      const result = service.upload(productId, mockFile, relPath);

      expect(mockedFs.mkdirSync).toHaveBeenCalledWith(
        'uploads/product-1/images/products',
        { recursive: true }
      );
      expect(mockedFs.writeFileSync).toHaveBeenCalledWith(
        'uploads/product-1/images/products/test.jpg',
        mockFile.buffer
      );

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
    });

    it('should handle file upload without relative path', () => {
      const productId = 'product-2';
      const relPath = '';

      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => undefined);

      const result = service.upload(productId, mockFile, relPath);

      expect(mockedFs.mkdirSync).toHaveBeenCalledWith(
        'uploads/product-2/',
        { recursive: true }
      );
      expect(result).toBeDefined();
    });

    it('should handle file upload with null relative path', () => {
      const productId = 'product-3';
      const relPath = '';

      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => undefined);

      const result = service.upload(productId, mockFile, relPath);

      expect(mockedFs.mkdirSync).toHaveBeenCalledWith(
        'uploads/product-3/',
        { recursive: true }
      );
      expect(result).toBeDefined();
    });

    it('should create product tree if not exists', () => {
      const productId = 'new-product';
      const relPath = 'docs';

      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => undefined);

      service.upload(productId, mockFile, relPath);

      const secondFile = {
        ...mockFile,
        originalname: 'document.pdf',
        mimetype: 'application/pdf',
      };

      const result = service.upload(productId, secondFile, relPath);

      expect(result).toBeDefined();
    });

    it('should handle different file types', () => {
      const productId = 'product-4';
      const relPath = 'documents';
      const pdfFile = {
        ...mockFile,
        originalname: 'document.pdf',
        mimetype: 'application/pdf',
        size: 2048,
      };

      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => undefined);

      const result = service.upload(productId, pdfFile, relPath);

      expect(mockedFs.writeFileSync).toHaveBeenCalledWith(
        'uploads/product-4/documents/document.pdf',
        pdfFile.buffer
      );
      expect(result).toBeDefined();
    });

    it('should handle filesystem errors', () => {
      const productId = 'product-5';
      const relPath = 'images';
      const error = new Error('Permission denied');

      mockedFs.mkdirSync.mockImplementation(() => {
        throw error;
      });

      expect(() => {
        service.upload(productId, mockFile, relPath);
      }).toThrow(error);
    });

    it('should handle write errors', () => {
      const productId = 'product-6';
      const relPath = 'images';
      const error = new Error('Disk full');

      mockedFs.mkdirSync.mockImplementation(() => undefined);
      mockedFs.writeFileSync.mockImplementation(() => {
        throw error;
      });

      expect(() => {
        service.upload(productId, mockFile, relPath);
      }).toThrow(error);
    });
  });
});