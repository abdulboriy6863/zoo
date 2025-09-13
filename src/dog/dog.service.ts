import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW!';
  }

  public intraduce(): string {
    return 'My name is REX!';
  }
}
