import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Funcion } from 'src/entities/funcion.entity';
import { IndidenciaMedida } from 'src/entities/incidencia-medida.entity';
import { Incidencia } from 'src/entities/incidencia.entity';
import { Medida } from 'src/entities/medida.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class TeatroService {
            constructor(
            @InjectRepository(Incidencia)
            private readonly incidenciaRepository: Repository<Incidencia>,
            @InjectRepository(Funcion)
                    private readonly funcionRepository: Repository<Funcion>,
            @InjectRepository(Medida)
            private readonly medidaRepository: Repository<Medida>,
            @InjectRepository(IndidenciaMedida)
            private readonly incidenciaMedidaRepository: Repository<IndidenciaMedida>,
        ) {}

        // DAO findAll()
        findAll() {
           return this.funcionRepository.find(); // SELECT * FROM FUNCION
        }
        addFuncionEnma(nombre: string, aforo: number) {
            // create 
            /// save
             const funcion = this.funcionRepository.create({
                        nombre,
                        aforo
                    });
            return this.funcionRepository.save(funcion);


        }


    }
