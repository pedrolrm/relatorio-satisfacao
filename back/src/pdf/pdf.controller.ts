// src/pdf/pdf.controller.ts
import { Body, Controller, Get, Post, Res } from '@nestjs/common'
import type { Response } from 'express'
import { PdfService } from './pdf.service'

@Controller('pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Get('gerar')
  async gerar(@Res() res: Response) {
    const pdf = await this.pdfService.gerar()

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="relatorio.pdf"',
    })

    res.send(pdf)
  }

  @Post('gerar')
  async gerarComDados(
    @Body()
    body: {
      filename?: string
      localStorageData?: Record<string, string>
    },
    @Res() res: Response,
  ) {
    const rawName = (body?.filename || 'relatorio.pdf').trim()
    const safeName = (rawName.endsWith('.pdf') ? rawName : `${rawName}.pdf`).replace(/[^a-zA-Z0-9._-]/g, '_')
    const pdf = await this.pdfService.gerar(body?.localStorageData)

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${safeName}"`,
    })

    res.send(pdf)
  }
}