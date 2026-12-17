---
name: CV PDF Generation
description: Genera la versión HTML y PDF del currículum.
---
Siempre deberá tener de existir el archivo `cv.yaml` para utilizar esta skill, ya que el currículum en HTML y PDF se genera a partir de este arhcivo.

### Scripts de la skill
- `scripts/build-cv.js`: genera `cv.html` a partir de `cv.yaml`. No modificarlo salvo necesidad técnica.
- `scripts/generate-pdf.js`: exporta `cv.html` a PDF generando `cv.pdf`. No modificarlo salvo necesidad técnica.

Uso de los scripts (las rutas son opcionales):
- `npm run build -- <entrada.yaml> [salida.html]`: si no se indica salida, se crea junto a la entrada con el mismo nombre. Sin argumentos busca `cv.yaml` en `scripts/` y falla si no existe.
- `npm run pdf -- <entrada.html> [salida.pdf]`: mismas reglas. Sin argumentos busca `cv.html` en `scripts/`.
- Ambos comandos no deben escribir en `originals/` salvo soicitación explícita.

Ejemplo para una candidatura:
```bash
npm run build -- candidaturas/202607012015/cv.yaml
npm run pdf -- candidaturas/202607012015/cv.html
```

Una vez generado el currículum en PDF debe validarse el PDF con la skill `cv-pdf-validation`.