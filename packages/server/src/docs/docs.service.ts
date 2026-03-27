import { Injectable } from '@nestjs/common'
import { PrismaService } from '../db/prisma.service'
import { CreateDocDto } from './dto/create-doc.dto'
import { UpdateDocDto } from './dto/update-doc.dto'

const includeUsers = { createdBy: true, updatedBy: true } as const

@Injectable()
export class DocsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.doc.findMany({
      include: includeUsers,
      orderBy: { updatedAt: 'desc' },
    })
  }

  findOne(id: string) {
    return this.prisma.doc.findUnique({
      where: { id },
      include: includeUsers,
    })
  }

  create(dto: CreateDocDto) {
    return this.prisma.doc.create({
      data: {
        title: dto.title,
        createdById: dto.createdById,
        updatedById: dto.createdById,
      },
      include: includeUsers,
    })
  }

  update(id: string, dto: UpdateDocDto) {
    return this.prisma.doc.update({
      where: { id },
      data: {
        ...dto,
        updatedAt: new Date(),
      },
      include: includeUsers,
    })
  }

  remove(id: string) {
    return this.prisma.doc.delete({ where: { id } })
  }

  async getYdoc(id: string) {
    const doc = await this.prisma.doc.findUnique({
      where: { id },
      select: { ydoc: true },
    })
    return { ydoc: doc?.ydoc ? Buffer.from(doc.ydoc).toString('base64') : null }
  }

  async saveYdoc(id: string, ydocBase64: string) {
    await this.prisma.doc.update({
      where: { id },
      data: { ydoc: Buffer.from(ydocBase64, 'base64') },
    })
    return { saved: true }
  }
}
