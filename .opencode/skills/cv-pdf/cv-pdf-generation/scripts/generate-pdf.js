#!/usr/bin/env node
/**
 * Exporta un HTML a PDF A4 usando Playwright.
 * Uso: npm install && npx playwright install chromium
 *      npm run pdf -- [entrada.html] [salida.pdf]
 * Por defecto busca cv.html en este directorio. La salida, si no se indica,
 * se crea junto a la entrada. Nunca escribe en originals/.
 */
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const projectRoot = path.resolve(__dirname, '../../../../..');
const originalsDir = path.join(projectRoot, 'originals');

function resolveInput(arg) {
  const candidate = arg ? path.resolve(arg) : path.join(__dirname, 'cv.html');
  if (!fs.existsSync(candidate)) {
    throw new Error(`No se encuentra el HTML de entrada: ${candidate}\nIndica la ruta: npm run pdf -- <ruta/cv.html>`);
  }
  return candidate;
}

function resolveOutput(arg, input) {
  const output = arg
    ? path.resolve(arg)
    : path.join(path.dirname(input), `${path.basename(input, path.extname(input))}.pdf`);
  if (output === originalsDir || output.startsWith(originalsDir + path.sep)) {
    throw new Error(`No se puede escribir en originals/: ${output}\nIndica otra ruta de salida.`);
  }
  return output;
}

async function main() {
  const htmlPath = resolveInput(process.argv[2]);
  const outputPath = resolveOutput(process.argv[3], htmlPath);
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1100 },
      deviceScaleFactor: 1,
    });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: 'print' });

    const layout = await page.evaluate(() => ({
      pageHeight: document.querySelector('.cv').scrollHeight,
      pageWidth: document.querySelector('.cv').scrollWidth,
      bodyHeight: document.body.scrollHeight,
    }));
    console.log('Dimensiones de la plantilla (CSS px):', layout);

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
      outline: true,
      displayHeaderFooter: false,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
    });
    console.log(`PDF generado: ${outputPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error('No se pudo generar el PDF:', error.message);
  process.exitCode = 1;
});
