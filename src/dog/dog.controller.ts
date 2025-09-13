import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get() // get decorator
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('greet/:id')
  public intraduce(@Param() params: any, @Query() query: any): string {
    console.log('params:', params);
    console.log('query:', query);
    return this.dogService.intraduce();
  }

  @Post('edit')
  public modifyName(@Body() body: any): string {
    console.log('body:', body);
    // console.log('query:', query);
    return this.dogService.modifyName();
  }
}
