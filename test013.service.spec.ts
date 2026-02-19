import { Test, TestingModule } from '@nestjs/testing';
import { Test013Service } from './test013.service';

describe('Test013Service', () => {
  let service: Test013Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Test013Service],
    }).compile();

    service = module.get<Test013Service>(Test013Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
