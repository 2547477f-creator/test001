import { Injectable } from '@nestjs/common';
import { CreateTest013Dto } from './dto/create-test013.dto';
import { UpdateTest013Dto } from './dto/update-test013.dto';

@Injectable()
export class Test013Service {
  create(createTest013Dto: CreateTest013Dto) {
    return 'This action adds a new test013';
  }

  findAll() {
    return `This action returns all test013`;
  }

  findOne(id: number) {
    return `This action returns a #${id} test013`;
  }

  update(id: number, updateTest013Dto: UpdateTest013Dto) {
    return `This action updates a #${id} test013`;
  }

  remove(id: number) {
    return `This action removes a #${id} test013`;
  }
}
