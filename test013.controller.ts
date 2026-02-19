import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Test013Service } from './test013.service';
import { CreateTest013Dto } from './dto/create-test013.dto';
import { UpdateTest013Dto } from './dto/update-test013.dto';

@Controller('test013')
export class Test013Controller {
  constructor(private readonly test013Service: Test013Service) {}

  @Post()
  create(@Body() createTest013Dto: CreateTest013Dto) {
    return this.test013Service.create(createTest013Dto);
  }

  @Get()
  findAll() {
    return this.test013Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.test013Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTest013Dto: UpdateTest013Dto) {
    return this.test013Service.update(+id, updateTest013Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.test013Service.remove(+id);
  }
}
