import {IsIn,IsNotEmpty,IsOptional,IsString,IsUUID,Max,MaxLength} from "class-validator";

export class CreateTemplateDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    title: string;

    @IsString()
    @IsIn(["贪心","二分","动态规划","图论","数据结构","数学","字符串","其他"])
    category: string;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    tags?:string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?:string;

    @IsString()
    @IsNotEmpty()
    content: string;

}