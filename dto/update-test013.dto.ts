import { PartialType } from '@nestjs/mapped-types';
import { CreateTest013Dto } from './create-test013.dto';

export class UpdateTest013Dto extends PartialType(CreateTest013Dto) {}
