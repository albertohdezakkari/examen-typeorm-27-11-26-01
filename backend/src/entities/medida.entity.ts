import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { IndidenciaMedida } from "./incidencia-medida.entity";

@Entity({name: "MEDIDA"})
export class Medida{
    @PrimaryGeneratedColumn({ name: "ID" })
    id: number;
    @Column({ name: "NOMBRE", type: "varchar", length: 120 })
    nombre: string;

   // OneToMany
    @OneToMany(() => IndidenciaMedida, 
        (incidenciaMedidas) => incidenciaMedidas.medida)
    incidenciaMedidas:IndidenciaMedida[];

}