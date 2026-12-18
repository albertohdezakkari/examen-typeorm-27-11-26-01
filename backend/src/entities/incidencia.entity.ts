import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Funcion } from "./funcion.entity";
import { IndidenciaMedida } from "./incidencia-medida.entity";

@Entity({name: "INCIDENCIA"})
export class Incidencia{
    @PrimaryGeneratedColumn({ name: "ID" })
    id: number;
    @Column({ name: "DESCRIPCION", type: "varchar", length: 120 })
    descripcion: string;

    @Column({ name: "PRIORIDAD", type: "integer"})
    prioridad: number;

    @ManyToOne(() => Funcion, (funcion) => funcion.incidencias)
    @JoinColumn({ name: "ID_FUNCION" })
    funcion:Funcion;

    // OneToMany
    @OneToMany(() => IndidenciaMedida, 
        (incidenciaMedidas) => incidenciaMedidas.incidencia)
    incidenciaMedidas:IndidenciaMedida[];

}