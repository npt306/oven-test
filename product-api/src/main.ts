import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors();

  const configService = app.get(ConfigService);

  // Swagger setup
  if (process.env.NODE_ENV == 'development') {
    const config = new DocumentBuilder()
      .setTitle('Products API')
      .setDescription('API documentation for the Products service')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
    console.log(`Swagger docs available at http://localhost:${process.env.PORT ?? 3000}/docs`);
  }

  const port = configService.get<number>('PORT') ?? 3000;
  const env = configService.get<string>('NODE_ENV') ?? 'development';
  const host = env === 'production' ? '0.0.0.0' : '127.0.0.1';

  await app.listen(port, host);
  console.log(`Server running in ${env} mode at http://${host}:${port}/api at ${new Date().toISOString()}`);
}
bootstrap();
