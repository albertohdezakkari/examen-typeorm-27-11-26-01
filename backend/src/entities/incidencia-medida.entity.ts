import { Column, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { Incidencia } from "./incidencia.entity";
import { Medida } from "./medida.entity";

export class IndidenciaMedida{
    @PrimaryColumn({ name: "ID_INCIDENCIA" })
    idIncidencia: number;
    @PrimaryColumn({ name: "ID_MEDIDA" })
    idMedida: number;

    @Column({ name: "ESTADO", type: "varchar", length: 120 })
    estado: string;
    
    //ManyToOne
        // Foreign Key
    @ManyToOne(() => Incidencia, (incidencia) => incidencia.incidenciaMedidas)
    @JoinColumn({ name: "ID_INCIDENCIA" })
    incidencia:Incidencia;
    //ManyToOne
        // Foreign Key
    @ManyToOne(() => Medida, (medida) => medida.incidenciaMedidas)
    @JoinColumn({ name: "ID_MEDIDA" })
    medida:Medida;

    
}