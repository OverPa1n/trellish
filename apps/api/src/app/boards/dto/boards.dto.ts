
import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBoardBody {
  @IsString()
  @MinLength(1)
  name!: string;
}

export class UpdateBoardBody {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string;
}