import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new product',
    description:
      'Tạo mới một sản phẩm với các trường: name, code, description (optional), price.',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          example: 'iPhone 15',
          description: 'Tên sản phẩm',
        },
        code: {
          type: 'string',
          example: 'IP15-256GB',
          description: 'Mã SKU/code sản phẩm, duy nhất',
        },
        description: {
          type: 'string',
          example: 'Phiên bản 256GB, màu đen',
          description: 'Mô tả sản phẩm (tùy chọn)',
        },
        price: {
          type: 'number',
          example: 24990000,
          description: 'Giá sản phẩm',
        },
      },
      required: ['name', 'code', 'price'],
    },
  })
  @ApiResponse({
    status: 201,
    description: 'The product has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get product by id',
    description:
      'Truy vấn chi tiết một sản phẩm theo id (UUID). Trả về thông tin sản phẩm nếu tìm thấy, trả về lỗi nếu không tồn tại hoặc id không hợp lệ.',
  })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'UUID của sản phẩm cần truy vấn',
    example: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
  })
  @ApiResponse({
    status: 200,
    description: 'Product found.',
    schema: {
      example: {
        id: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
        name: 'iPhone 15',
        code: 'IP15-256GB',
        description: 'Phiên bản 256GB, màu đen',
        price: 24990000,
        created_at: '2025-10-05T17:00:00.000Z',
        updated_at: '2025-10-05T17:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Product not found.' })
  async findOne(@Param('id') id: string) {
    const productId = id.trim();
    const product = await this.productsService.findOne(productId);
    if (!product) {
      return { statusCode: 404, message: 'Product not found' };
    }
    return product;
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update product by id',
    description: 'Cập nhật thông tin sản phẩm theo id (UUID).',
  })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'UUID của sản phẩm cần cập nhật',
    example: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        price: {
          type: 'number',
          example: 30990000,
          description: 'Giá sản phẩm',
        },
      },
      required: [],
    },
  })
  @ApiResponse({ status: 200, description: 'Product updated.' })
  @ApiResponse({ status: 404, description: 'Product not found.' })
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const productId = id.trim();
    const updated = await this.productsService.update(
      productId,
      updateProductDto,
    );
    if (!updated) {
      return { statusCode: 404, message: 'Product not found' };
    }
    return updated;
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete product by id',
    description: 'Xóa sản phẩm theo id (UUID).',
  })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'UUID của sản phẩm cần xóa',
    example: '9df81e6e-2eb8-48d5-81a3-d9f6ce1f7758',
  })
  @ApiResponse({ status: 200, description: 'Product deleted.' })
  @ApiResponse({ status: 404, description: 'Product not found.' })
  async remove(@Param('id') id: string) {
    const productId = id.trim();
    const result = await this.productsService.remove(productId);
    if (!result) {
      return { statusCode: 404, message: 'Product not found' };
    }
    return result;
  }
}
