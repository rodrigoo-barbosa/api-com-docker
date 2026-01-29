import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("leitura")
export class Leitura {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "number", unique: true, nullable: false })
    umidade: string;

    @Column({ type: "number", nullable: false })
    temperatura: string;

    @Column({ type: "date", nullable: true })
    dataHora: string;

}