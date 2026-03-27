import { Module } from '@nestjs/common'
import { PrismaModule } from '../db/prisma.module'
import { DocsController } from './docs.controller'
import { DocsResolver } from './docs.resolver'
import { DocsService } from './docs.service'

@Module({
  imports: [PrismaModule],
  controllers: [DocsController],
  providers: [DocsResolver, DocsService],
  exports: [DocsService],
})
export class DocsModule {}
