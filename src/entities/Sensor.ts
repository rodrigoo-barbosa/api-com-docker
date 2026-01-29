import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("sensor")
export class Sensor {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar", length: 100, nullable: false })
    nome: string;

    @Column({ type: "varchar", nullable: true })
    descricao: string;

    @Column({ type: "enum", enum: ["Floresta", "Deserto", "Savana", "Tundra", "Aquático"], nullable: false })
    bioma: string;

        @Column({ type: "varchar", length: 8, nullable: false })
    serialNumber: string;

    @Column({ type: "varchar", nullable: false })
    fabricante: string;

    @Column({ type: "varchar", nullable: false })
    modelo: string;

    @Column({ type: "varchar", nullable: false })
    tipo: string;

    @Column({ type: "enum", enum: ["Ativo", "Inativo", "Manutencao"], nullable: false })
    status: string;

    @Column({ type: "varchar", nullable: true })
    ipFixo: string;

    @Column({ type: "date", nullable: false })
    dataInstalacao: Date;

    @Column({ type: "date", nullable: true })
    dataManutencao: Date;

    @Column({ type: "float", nullable: false })
    cicloLeitura: number;

    @Column({ type: "float", nullable: false })
    latitude: number;

    @Column({ type: "float", nullable: false })
    longitude: number;

    @Column({ type: "varchar", nullable: true })
    finalidade: string;

    @Column({ type: "float", nullable: false })
    largura: number;

    @Column({ type: "float", nullable: false })
    comprimento: number;

    @Column({ type: "varchar", nullable: true })
    relevo: string;
}