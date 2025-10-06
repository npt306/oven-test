import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;
  let repository: Repository<Product>;

  const mockProduct: Product = {
    id: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
    name: 'Test Product',
    code: 'TP001',
    description: 'Test Description',
    price: 100,
    created_at: new Date(),
    updated_at: new Date(),
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    merge: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repository = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a product', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        code: 'TP001',
        description: 'Test Description',
        price: 100,
      };

      mockRepository.create.mockReturnValue(mockProduct);
      mockRepository.save.mockResolvedValue(mockProduct);

      const result = await service.create(createProductDto);

      expect(repository.create).toHaveBeenCalledWith(createProductDto);
      expect(repository.save).toHaveBeenCalledWith(mockProduct);
      expect(result).toEqual(mockProduct);
    });

    it('should handle database errors during creation', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        code: 'TP001',
        price: 100,
      };

      const error = new Error('Database connection failed');
      mockRepository.create.mockReturnValue(mockProduct);
      mockRepository.save.mockRejectedValue(error);

      await expect(service.create(createProductDto)).rejects.toThrow(error);
    });
  });

  describe('findOne', () => {
    it('should return a product when found', async () => {
      const id = '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758';
      mockRepository.findOne.mockResolvedValue(mockProduct);

      const result = await service.findOne(id);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(result).toEqual(mockProduct);
    });

    it('should return null when product not found', async () => {
      const id = 'non-existent';
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findOne(id);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a product when found', async () => {
      const id = '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
        price: 150,
      };
      const updatedProduct = { ...mockProduct, ...updateProductDto };

      mockRepository.findOne.mockResolvedValue(mockProduct);
      mockRepository.merge.mockReturnValue(updatedProduct);
      mockRepository.save.mockResolvedValue(updatedProduct);

      const result = await service.update(id, updateProductDto);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(repository.merge).toHaveBeenCalledWith(
        mockProduct,
        updateProductDto,
      );
      expect(repository.save).toHaveBeenCalledWith(updatedProduct);
      expect(result).toEqual(updatedProduct);
    });

    it('should return null when product not found', async () => {
      const id = 'non-existent';
      const updateProductDto: UpdateProductDto = {
        name: 'Updated Product',
      };

      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.update(id, updateProductDto);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should remove a product when found and return the deleted product', async () => {
      const id = '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758';
      mockRepository.findOne.mockResolvedValue(mockProduct);
      mockRepository.remove.mockResolvedValue(mockProduct);

      const result = await service.remove(id);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(repository.remove).toHaveBeenCalledWith(mockProduct);
      expect(result).toEqual(mockProduct);
    });

    it('should return null when product not found', async () => {
      const id = 'non-existent';
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.remove(id);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(repository.remove).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });
});
