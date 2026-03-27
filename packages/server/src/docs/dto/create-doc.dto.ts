import { IsOptional, IsString } from 'class-validator'

export class CreateDocDto {
  @IsOptional()
  @IsString()
  title?: string

  @IsString()
  createdById: string
}
