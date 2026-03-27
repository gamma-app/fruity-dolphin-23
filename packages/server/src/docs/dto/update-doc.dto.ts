import { IsOptional, IsString } from 'class-validator'

export class UpdateDocDto {
  @IsOptional()
  @IsString()
  title?: string

  @IsOptional()
  @IsString()
  content?: string

  @IsOptional()
  @IsString()
  updatedById?: string
}
