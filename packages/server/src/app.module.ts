import { Module } from '@nestjs/common'
import { GraphQLModule } from '@nestjs/graphql'
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo'
import { join } from 'path'
import { PrismaModule } from './db/prisma.module'
import { DocsModule } from './docs/docs.module'
import { UsersModule } from './users/users.module'
import { CardsModule } from './cards/cards.module'
import { AppController } from './app.controller'

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: ['./**/*.graphql'],
      definitions: {
        path: join(process.cwd(), 'src/graphql.ts'),
        outputAs: 'class',
      },
    }),
    PrismaModule,
    DocsModule,
    UsersModule,
    CardsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
