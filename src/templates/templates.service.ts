import { Injectable,NotFoundException } from '@nestjs/common';
import {CreateTemplateDto} from './dto/create-template.dto.js';
import {UpdateTemplateDto} from './dto/update-template.dto.js';
import { Template } from './template.entity.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
@Injectable()
export class TemplatesService {
    constructor(
        @InjectRepository(Template)
        private readonly templateRepository: Repository<Template>
    ) {}
    findAll(category?: string,keyword?: string):Promise<Template[]>{
        const qb = this.templateRepository.createQueryBuilder("template");
        if(category){
            qb.andWhere("template.category = :category",{category});
        }
        if(keyword){
            qb.andWhere("template.title like :keyword",{keyword:`%${keyword}%`});
        }
        return qb.orderBy("template.createdAt","DESC").getMany();
    }
    async findOne(id:number):Promise<Template | null>{
        const t = await this.templateRepository.findOneBy({id});
        return t;
    }
    async create(body:CreateTemplateDto):Promise<Template>{
        const t = this.templateRepository.create(body);
        return await this.templateRepository.save(t);
    }
    async update(id:number,body:UpdateTemplateDto):Promise<Template>{
        const t = await this.templateRepository.findOneBy({id});
        if(!t){
            throw new NotFoundException(`模板不存在`);
        }
        const clean = Object.fromEntries(Object.entries(body).filter(([_,v])=>v!==undefined));
        Object.assign(t,clean);
        return await this.templateRepository.save(t);
    }
    async remove(id:number):Promise<void>{
        const t = await this.templateRepository.findOneBy({id});
        if(!t){
            throw new NotFoundException(`模板不存在`);
        }
        await this.templateRepository.remove(t);
    }
}