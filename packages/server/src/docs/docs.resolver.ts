import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { DocsService } from './docs.service'
import { CreateDocDto } from './dto/create-doc.dto'
import { UpdateDocDto } from './dto/update-doc.dto'

@Resolver('Doc')
export class DocsResolver {
  constructor(private readonly docsService: DocsService) {}

  @Query('docs')
  findAll() {
    return this.docsService.findAll()
  }

  @Query('doc')
  findOne(@Args('id') id: string) {
    return this.docsService.findOne(id)
  }

  @Mutation('createDoc')
  create(@Args('input') input: CreateDocDto) {
    return this.docsService.create(input)
  }

  @Mutation('updateDoc')
  update(@Args('id') id: string, @Args('input') input: UpdateDocDto) {
    return this.docsService.update(id, input)
  }

  @Mutation('deleteDoc')
  remove(@Args('id') id: string) {
    return this.docsService.remove(id)
  }
}
