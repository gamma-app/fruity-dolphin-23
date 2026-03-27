import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common'
import { Prisma, PrismaClient as PrismaClientBase } from '@prisma/client'

// Users of PrismaService should prefer to import these types instead of referencing types
// from @prisma/client directly.
export type PrismaClient = InstanceType<typeof PrismaService>
export type PrismaTransactionClient = Parameters<
  Parameters<PrismaClient['$transaction']>[0]
>[0]

@Injectable()
export class PrismaService
  extends PrismaClientBase
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger: Logger = new Logger(PrismaService.name)
  constructor() {
    super({
      log: [
        {
          emit: 'event',
          level: 'query',
        },
        {
          emit: 'stdout',
          level: 'error',
        },
        {
          emit: 'stdout',
          level: 'warn',
        },
      ],
    })

    // Uncomment this to log all of the sql this server runs
    // this.$on('query' as any, (e: Prisma.QueryEvent) => {
    //   this.logger.debug(
    //     `Query completed (${e.duration} ms): ${e.query} params: ${e.params}`
    //   )
    // })
  }

  async onModuleInit() {
    await this.$connect()
  }

  async onModuleDestroy() {
    await this.$disconnect()
  }
}
