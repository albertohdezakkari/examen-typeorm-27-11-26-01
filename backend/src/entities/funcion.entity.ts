import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Incidencia } from "./incidencia.entity";

@Entity({name: "FUNCION"})
export class Funcion{
    @PrimaryGeneratedColumn({ name: "ID" })
    id: number;
    @Column({ name: "NOMBRE", type: "varchar", length: 120 })
    nombre: string;

    @Column({ name: "AFORO", type: "integer"})
    aforo: number;
    
    @OneToMany(() => Incidencia, (incidencia) => incidencia.funcion)
    incidencias:Incidencia[];

}
