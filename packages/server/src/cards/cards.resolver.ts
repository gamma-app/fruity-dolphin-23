import { Injectable } from '@nestjs/common'
import { Args, Query, Resolver } from '@nestjs/graphql'

import { CardsService } from './cards.service'

@Resolver('Card')
@Injectable()
export class CardsResolver {
  constructor(private readonly cardsService: CardsService) {}

  @Query('cards')
  async cards(@Args('docId') docId: string) {
    return this.cardsService.getCardsForDoc(docId)
  }
}
