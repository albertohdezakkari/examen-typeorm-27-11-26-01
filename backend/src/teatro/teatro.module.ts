import { Module } from '@nestjs/common';
import { TeatroService } from './teatro.service';
import { TeatroController } from './teatro.controller';
import { Incidencia } from 'src/entities/incidencia.entity';
import { Funcion } from 'src/entities/funcion.entity';
import { IndidenciaMedida } from 'src/entities/incidencia-medida.entity';
import { Medida } from 'src/entities/medida.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature(
    [Incidencia,
     Funcion, 
     IndidenciaMedida, 
     Medida
    ])
    ],

  providers: [TeatroService],
  controllers: [TeatroController]
})
export class TeatroModule {}
