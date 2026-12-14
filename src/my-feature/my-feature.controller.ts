import { Body, Controller, Get, Post } from "@nestjs/common";
import { MyFeatureService } from "./my-feature.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";


@Controller('my-feature')
export class MyFeatureController{
    constructor(private readonly myFeatureService:MyFeatureService){}

    @Get("/show")
    getSomething(){
        return "Hello from my feature"
    }

    @Get("/")
    getAllUser(){
        return this.myFeatureService.getUser();
    }

    @Post("/")
    createUser(
        @Body() userData:CreateUserDto,
    ){
        return this.myFeatureService.createUser(userData);
    }
}