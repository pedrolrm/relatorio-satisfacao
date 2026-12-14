// src/pdf/pdf.service.ts
import { Injectable } from '@nestjs/common'
import * as puppeteer from 'puppeteer'
import * as fs from 'fs'

@Injectable()
export class PdfService {
  async gerar(localStorageData?: Record<string, string>): Promise<Buffer> {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })

    const page = await browser.newPage()
    
    await page.setViewport({ width: 1240, height: 1754 })

    if (localStorageData && Object.keys(localStorageData).length > 0) {
      await page.evaluateOnNewDocument((data: Record<string, string>) => {
        for (const [key, value] of Object.entries(data)) {
          if (typeof value === 'string') {
            window.localStorage.setItem(key, value)
          }
        }
      }, localStorageData)
    }

    await page.goto('http://localhost:3000/home', {
      waitUntil: 'networkidle0'
    })

    await page.emulateMediaType('screen')

    await page.addStyleTag({
      content: `
        @page {
          size: A4 portrait;
          margin: 0;
        }

        body {
          background: #fff !important;
        }

        main {
          display: block !important;
          min-height: 0 !important;
          overflow: visible !important;
          padding: 0 !important;
          background: #fff !important;
        }

        nextjs-portal,
        #nextjs-portal,
        [data-nextjs-dialog-overlay],
        [data-nextjs-toast],
        [data-no-pdf] {
          display: none !important;
        }

        [data-pdf-page] {
          width: 794px !important;
          min-width: 794px !important;
          min-height: 1123px !important;
          margin: 0 !important;
          box-shadow: none !important;
          break-after: page;
          page-break-after: always;
        }

        [data-pdf-page]:last-child {
          break-after: auto;
          page-break-after: auto;
        }
      `,
    })

    await page.evaluate(async () => {
      await document.fonts.ready
    })

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' }
    })

    await browser.close()

    fs.writeFileSync('./relatorio.pdf', pdf)

    return Buffer.from(pdf)
  }
}
