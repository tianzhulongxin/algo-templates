import { Module } from '@nestjs/common';
import { TemplatesController } from './templates.controller.js';
import { TemplatesService } from './templates.service.js';
import {TypeOrmModule} from '@nestjs/typeorm';
import { Template } from './template.entity.js';
@Module({
  imports: [
    TypeOrmModule.forFeature([Template])
  ],
  controllers: [TemplatesController],
  providers: [TemplatesService]
})
export class TemplatesModule {}
