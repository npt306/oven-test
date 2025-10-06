import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

  const mockProduct: Product = {
    id: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
    name: 'Test Product',
    code: 'TP001',
    description: 'Test Description',
    price: 100,
    created_at: new Date(),
    updated_at: new Date(),
  };

  const mockProductsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a product successfully', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        code: 'TP001',
        description: 'Test Description',
        price: 100,
      };

      mockProductsService.create.mockResolvedValue(mockProduct);

      const result = await controller.create(createProductDto);

      expect(service.create).toHaveBeenCalledWith(createProductDto);
      expect(result).toEqual(mockProduct);
    });

    it('should handle service errors during creation', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        code: 'TP001',
        price: 100,
      };

      const error = new Error('Database error');
      mockProductsService.create.mockRejectedValue(error);

      await expect(controller.create(createProductDto)).rejects.toThrow(error);
    });
  });


  describe('findOne', () => {
    it('should return a product by id', async () => {
      const id = '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758';
      mockProductsService.findOne.mockResolvedValue(mockProduct);

      const result = await controller.findOne(id);

      expect(service.findOne).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProduct);
    });

    it('should return error object when product not found', async () => {
      const id = 'non-existent';
      mockProductsService.findOne.mockResolvedValue(null);

      const result = await controller.findOne(id);

      expect(service.findOne).toHaveBeenCalledWith(id);
      expect(result).toEqual({
        statusCode: 404,
        message: 'Product not found',
      });
    });
  });

  describe('update', () => {
    it('should update a product successfully', async () => {
      const id = '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
        price: 150,
      };
      const updatedProduct = { ...mockProduct, ...updateProductDto };

      mockProductsService.update.mockResolvedValue(updatedProduct);

      const result = await controller.update(id, updateProductDto);

      expect(service.update).toHaveBeenCalledWith(id, updateProductDto);
      expect(result).toEqual(updatedProduct);
    });

    it('should return error object when updating non-existent product', async () => {
      const id = 'non-existent';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
      };

      mockProductsService.update.mockResolvedValue(null);

      const result = await controller.update(id, updateProductDto);

      expect(service.update).toHaveBeenCalledWith(id, updateProductDto);
      expect(result).toEqual({
        statusCode: 404,
        message: 'Product not found',
      });
    });
  });

  describe('remove', () => {
    it('should remove a product successfully and return the deleted product', async () => {
      const id = '1';

      mockProductsService.remove.mockResolvedValue(mockProduct);

      const result = await controller.remove(id);

      expect(service.remove).toHaveBeenCalledWith(id);
      expect(result).toEqual(mockProduct);
    });

    it('should return error object when removing non-existent product', async () => {
      const id = 'non-existent';

      mockProductsService.remove.mockResolvedValue(null);

      const result = await controller.remove(id);

      expect(service.remove).toHaveBeenCalledWith(id);
      expect(result).toEqual({
        statusCode: 404,
        message: 'Product not found',
      });
    });
  });
});
