import { Controller, Get, Put, Body, Param } from '@nestjs/common'
import { DocsService } from './docs.service'

@Controller('api/docs')
export class DocsController {
  constructor(private readonly docsService: DocsService) {}

  @Get(':id/ydoc')
  getYdoc(@Param('id') id: string) {
    return this.docsService.getYdoc(id)
  }

  @Put(':id/ydoc')
  saveYdoc(@Param('id') id: string, @Body() body: { ydoc: string }) {
    return this.docsService.saveYdoc(id, body.ydoc)
  }
}
