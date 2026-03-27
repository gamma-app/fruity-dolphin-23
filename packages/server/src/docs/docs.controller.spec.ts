import { Test, TestingModule } from '@nestjs/testing'
import { DocsController } from './docs.controller'
import { DocsService } from './docs.service'

const mockDocsService = {
  getYdoc: jest.fn().mockResolvedValue({ ydoc: null }),
  saveYdoc: jest.fn().mockResolvedValue({ saved: true }),
}

describe('DocsController', () => {
  let controller: DocsController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocsController],
      providers: [{ provide: DocsService, useValue: mockDocsService }],
    }).compile()

    controller = module.get<DocsController>(DocsController)
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })

  describe('getYdoc', () => {
    it('should return ydoc data', async () => {
      const result = await controller.getYdoc('doc-1')
      expect(result).toEqual({ ydoc: null })
      expect(mockDocsService.getYdoc).toHaveBeenCalledWith('doc-1')
    })
  })

  describe('saveYdoc', () => {
    it('should save ydoc data', async () => {
      const result = await controller.saveYdoc('doc-1', { ydoc: 'base64data' })
      expect(result).toEqual({ saved: true })
      expect(mockDocsService.saveYdoc).toHaveBeenCalledWith('doc-1', 'base64data')
    })
  })
})
