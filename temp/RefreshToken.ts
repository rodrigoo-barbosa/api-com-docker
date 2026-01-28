import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import Pesquisador from "./Pesquisador.js";

@Entity("refresh_tokens")
export default class RefreshToken {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", unique: true })
  jti: string;

  @ManyToOne(() => Pesquisador, { onDelete: "CASCADE" })
  pesquisador: Pesquisador;

  @CreateDateColumn()
  // O restante do código não está visível na imagem, 
  // mas geralmente termina com a definição da coluna de data.
}