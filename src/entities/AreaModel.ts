import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("leitura")
export class Leitura {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar", length: 100, nullable: false })
    nome: string;

    @Column({ type: "varchar", nullable: true })
    descricao: string;

    @Column({ type: "enum", enum: ["Floresta", "Deserto", "Savana", "Tundra", "Aquático"], nullable: false })
    bioma: string;

    @Column({ type: "float", nullable: false })
    latitude: number;

    @Column({ type: "float", nullable: false })
    longitude: number;

    @Column({ type: "float", nullable: false })
    largura: number;

    @Column({ type: "float", nullable: false })
    comprimento: number;

    @Column({ type: "varchar", nullable: true })
    relevo: string;
}