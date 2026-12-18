import { Body, Controller, Get, Post } from '@nestjs/common';
import { TeatroService } from './teatro.service';

@Controller('teatro')
export class TeatroController {
    constructor(private readonly teatroService: TeatroService) {}

    /*
        Lista incidencias de «Función del viernes»
        curl -fsS -X GET "http://localhost:3000/teatro
    */
    @Get()
    findAll() {
        return this.teatroService.findAll();
    }
    /*
        Crea «Función del viernes»
        curl -fsS -X POST "http://localhost:3000/teatro" \
        -H 'Content-Type: application/json' \
        -d '{"nombre":"Función del viernes","aforo":120}'    
    */
    @Post()
    create(
            @Body() misBodyParams: { nombre: string; aforo: number }, 
    ){
        this.teatroService.addFuncionEnma(misBodyParams.nombre, 
                            misBodyParams.aforo);
    }






























}
