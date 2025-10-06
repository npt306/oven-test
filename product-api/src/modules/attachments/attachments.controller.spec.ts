import { Test, TestingModule } from '@nestjs/testing';
import { AttachmentsController } from './attachments.controller';
import { AttachmentsService } from './attachments.service';
import { Readable } from 'stream';

describe('AttachmentsController', () => {
  let controller: AttachmentsController;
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

  const mockAttachmentsService = {
    upload: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttachmentsController],
      providers: [
        {
          provide: AttachmentsService,
          useValue: mockAttachmentsService,
        },
      ],
    }).compile();

    controller = module.get<AttachmentsController>(AttachmentsController);
    service = module.get<AttachmentsService>(AttachmentsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('upload', () => {
    it('should upload a file successfully', async () => {
      const id = 'product-1';
      const path = 'images/products';
      const expectedResult = {
        success: true,
        filename: 'test.jpg',
        path: 'uploads/product-1/images/products/test.jpg',
        size: 1024,
        mimetype: 'image/jpeg',
      };

      mockAttachmentsService.upload.mockResolvedValue(expectedResult);

      const result = await controller.upload(id, mockFile, path);

      expect(service.upload).toHaveBeenCalledWith(id, mockFile, path);
      expect(result).toEqual(expectedResult);
    });

    it('should handle upload errors', async () => {
      const id = 'product-1';
      const path = 'images/products';
      const error = new Error('File upload failed');

      mockAttachmentsService.upload.mockRejectedValue(error);

      await expect(controller.upload(id, mockFile, path)).rejects.toThrow(error);
      expect(service.upload).toHaveBeenCalledWith(id, mockFile, path);
    });

    it('should handle missing file', async () => {
      const id = 'product-1';
      const path = 'images/products';
      const error = new Error('No file provided');

      mockAttachmentsService.upload.mockRejectedValue(error);

      await expect(controller.upload(id, undefined as any, path)).rejects.toThrow(error);
    });

    it('should handle invalid path', async () => {
      const id = 'product-1';
      const invalidPath = '../../../etc/passwd';
      const error = new Error('Invalid path');

      mockAttachmentsService.upload.mockRejectedValue(error);

      await expect(controller.upload(id, mockFile, invalidPath)).rejects.toThrow(error);
    });
  });
});