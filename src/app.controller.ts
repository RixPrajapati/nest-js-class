import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/greet')
  greet(): string {
    return 'Greetings from Rix Prajapati!';
  }

  @Get('/greet/:name')
  getGreetWithName(@Param('name') name:string){
    return "Hello "+name+" from Rix Prajapati"
  }

  @Post('/create/new/:uuid')
  createSomething(
    @Param('uuid') anyId:string,
    @Body() body:{name:string;age:number}
  ){
    return{
      "id":anyId,
      "name":body.name,
      "age":body.age,
    }
  }

}
