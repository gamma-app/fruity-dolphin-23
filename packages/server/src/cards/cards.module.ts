import { Module } from '@nestjs/common'

import { PrismaModule } from '../db/prisma.module'
import { CardsResolver } from './cards.resolver'
import { CardsService } from './cards.service'

@Module({
  imports: [PrismaModule],
  providers: [CardsResolver, CardsService],
  exports: [CardsService],
})
export class CardsModule {}
