import { Test, TestingModule } from '@nestjs/testing';
import { Test013Controller } from './test013.controller';
import { Test013Service } from './test013.service';

describe('Test013Controller', () => {
  let controller: Test013Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Test013Controller],
      providers: [Test013Service],
    }).compile();

    controller = module.get<Test013Controller>(Test013Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
