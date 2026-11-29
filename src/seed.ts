import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Template } from "./templates/template.entity.js";
import { TemplatesService } from "./templates/templates.service.js";
import { readFile } from "fs";
import { readFileSync } from "fs";
async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const remplates = [
        {
            title:"整数二分查找",
            category:"二分",
            tags:"二分,查找",
            description:"在一个有序数组中查找一个整数是否存在",
            content:readFileSync("./src/templates_data/binarySearch.cpp", "utf-8")
        },
        {
            title:"并查集(路径压缩+按秩合并)",
            category:"数据结构",
            tags:"并查集,DSU,图论",
            description:"维护集合合并与查询,近似O(1)的时间复杂度",
            content:readFileSync("./src/templates_data/DSU.cpp", "utf-8")
        },
        {
            title:"快速幂",
            category:"数学",
            tags:"快速幂,数论",
            description:"计算 a^b mod m",
            content:readFileSync("./src/templates_data/quickPow.cpp", "utf-8")
        }
    ];
    const repo = app.get(getRepositoryToken(Template));
    await repo.delete({source:"seed"}) ;
    

    for(const t of remplates){
        await repo.save(repo.create({...t,source:"seed"}));
        console.log(`已写入: ${t.title}`);
    }
    await app.close();


}
bootstrap();