// src/pdf/pdf.controller.ts
import { Controller, Get, Res } from '@nestjs/common'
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
}