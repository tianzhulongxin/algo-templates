import {Column, Entity, PrimaryGeneratedColumn,CreateDateColumn} from 'typeorm';

@Entity("templates")
export class Template{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    title:string;

    @Column()
    category:string;

    @Column({default:""})
    tags:string;

    @Column({default:""})
    description:string;

    @Column("text")
    content:string;

    @CreateDateColumn()
    createdAt:Date;
    @Column({default:"web"})
    source:string
}
