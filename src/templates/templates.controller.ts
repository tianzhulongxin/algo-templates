import { Controller,Get,Post,Patch,Delete,Param,Body,NotAcceptableException, Query } from '@nestjs/common';
import { TemplatesService } from './templates.service.js';
import { CreateTemplateDto } from './dto/create-template.dto.js';
import { UpdateTemplateDto } from './dto/update-template.dto.js';
@Controller('templates')
export class TemplatesController {
    constructor(private readonly templatesService: TemplatesService) {}
    @Get()
    findAll(@Query('category') category?: string,@Query('keyword') keyword?: string){
        return this.templatesService.findAll(category,keyword);
    }
    @Get(':id')
    async findOne(@Param('id') id:string){
        const t = await this.templatesService.findOne(Number(id));
        if(!t){
            throw new NotAcceptableException(`模板不存在`);
        }
        return t;
    }
    @Post()
    create(@Body()body: CreateTemplateDto){
        return this.templatesService.create(body)
    }
    @Patch(':id')
    async update(@Param('id') id:string,@Body()body: UpdateTemplateDto){
        return await this.templatesService.update(Number(id),body)
    }
    @Delete(':id')
    async remove(@Param('id') id:string){
        await this.templatesService.remove(Number(id));
        return{success:true,message:`模板已删除`};
    }
}

