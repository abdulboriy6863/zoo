import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';

@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Get() // get decorator
  public getHello(): string {
    return this.catService.getHello();
  }

  @Get('greet')
  public intraduce(): string {
    return this.catService.intraduce();
  }
}
