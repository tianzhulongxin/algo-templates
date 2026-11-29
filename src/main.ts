import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import {ValidationPipe} from '@nestjs/common';
import{NestExpressApplication} from '@nestjs/platform-express';
import { join } from 'node:path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));
  app.useStaticAssets(join(import.meta.dirname, '..', 'public'));
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
