import { Module } from '@nestjs/common';
import { Test013Service } from './test013.service';
import { Test013Controller } from './test013.controller';

@Module({
  controllers: [Test013Controller],
  providers: [Test013Service],
})
export class Test013Module {}
