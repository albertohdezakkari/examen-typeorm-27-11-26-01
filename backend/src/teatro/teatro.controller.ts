import { Controller, Get } from '@nestjs/common';
import { TeatroService } from './teatro.service';

@Controller('teatro')
export class TeatroController {
    constructor(private readonly teatroService: TeatroService) {}

    /*
        curl -i http://localhost:3000/teatro
    */
    @Get()
    findAll() {
        return this.teatroService.findAll();
    }
}
