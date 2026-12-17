# CV híbrido adaptable por IA

Este proyecto genera un CV en PDF adaptado a cada oferta de empleo. El contenido se escribe en YAML, y el agente de IA es quien analiza la oferta, extrae las palabras clave y adapta el CV. Los scripts solo convierten el YAML en HTML y PDF.

Sin un agente, el proyecto sirve solo para editar y exportar un CV. Esta guía explica cómo usarlo con un agente.

## 1. Qué necesitas

- Node.js 18 o superior y npm.
- Un agente de IA que pueda leer y editar archivos en esta carpeta, por ejemplo OpenCode.

Instalación, desde la carpeta del proyecto:

```bash
npm install
npx playwright install chromium
```

En Linux puede hacer falta `npx playwright install --with-deps chromium`.

## 2. Prepara tus datos

Antes de usar el agente, crea tus archivos personales. Ninguno de ellos se sube a git.

1. **Perfil**: copia `docs/profile/profile-template.md` a `docs/profile/profile.md` y rellénalo. El agente lo usa como fuente de tu experiencia. Puedes añadir documentos en `docs/profile/profile-details/` para ampliar cada área.
2. **CV maestro**: copia `originals/cv-template.yaml` a `originals/cv.yaml` y sustituye el contenido por tus datos. `originals/cv-template.yaml` es un ejemplo ficticio de John Doe.
3. **Foto** (opcional): colócala en `images/cv-photo.JPG` y pon la ruta en el campo `foto` de `originals/cv.yaml`.

El agente solo debe usar la experiencia que aparezca en tu perfil. Si tu perfil no dice que has hecho algo, no debe aparecer en el CV.

## 3. Flujo de trabajo con el agente

El flujo completo está en `AGENT.md`. En la práctica, es este:

1. **Analizar la oferta.** Abre el agente en la carpeta del proyecto y ejecuta el comando `/analyze` con el texto de la oferta, o pega la oferta directamente. El agente compara la oferta con tu perfil, valora el encaje y te da una recomendación. Este paso no modifica archivos.
2. **Decidir.** Si decides enviar la candidatura, indica el canal y el salario que solicitas. Si una oferta no especifica algo, el agente te lo preguntará.
3. **Crear la candidatura.** El agente crea `candidaturas/<id>/`, con el id en formato `aaaammddhhmm`, y copia en ella `cv.yaml` y `styles.css`. Cambia a un agente que pueda editar archivos si el análisis se hizo en modo de solo lectura.
4. **Guardar la valoración.** Se crea `valoración.md` en la carpeta de la candidatura.
5. **Extraer palabras clave.** El agente identifica requisitos, tecnologías y responsabilidades de la oferta.
6. **Adaptar el CV.** El agente edita `cv.yaml` de la candidatura. Cambia el titular, el perfil y las viñetas, sin añadir experiencia que no esté en tu perfil. El idioma del CV sigue el de la oferta: inglés si la oferta está en inglés, español si está en español. Si la oferta está en español pero la empresa parece internacional, el agente te preguntará.
7. **Generar HTML y PDF.** El agente ejecuta los scripts:
   ```bash
   npm run build -- candidaturas/<id>/cv.yaml
   npm run pdf -- candidaturas/<id>/cv.html
   ```
8. **Validar.** El agente comprueba que el PDF cabe en una página y que el texto se extrae en un orden correcto. Si algo falla, corrige el YAML y repite los pasos 6 y 7.
9. **Registrar el seguimiento.** Se añade una fila a `seguimiento.csv`. Puedes partir de `seguimiento-template.csv`. Las ofertas descartadas no se registran.

Antes de enviar, revisa tú el PDF. El agente puede equivocarse.

## 4. Qué hace cada parte del proyecto

- `AGENT.md`: las reglas del agente, incluido el flujo de trabajo y las normas para modificar el CV.
- `.opencode/commands/analyze.md`: el comando `/analyze`, que analiza una oferta.
- `.opencode/skills/`: las instrucciones que usa el agente para adaptar el CV y generar el PDF.
- `.opencode/skills/cv-pdf/cv-pdf-generation/scripts/`: los scripts que generan el HTML y el PDF.
- `originals/`: el CV maestro y su diseño. No se edita.
- `candidaturas/<id>/`: una carpeta por candidatura. No se sube a git.
- `docs/`: tu perfil. Solo `profile-template.md` se sube.
- `images/`: fotos. Solo `cv-template-photo.JPG` se sube.

## 5. Antes de subir el repositorio

`.gitignore` excluye `seguimiento.csv`, los PDF (salvo `originals/cv-template.pdf`), `originals/cv.yaml`, `originals/cv.html`, `candidaturas/`, `docs/profile/profile.md`, `docs/profile/profile-details/` y las fotos de `images/` salvo la plantilla.

Revisa con `git status` que no aparece ningún archivo personal. Si un dato personal ya se ha subido alguna vez, también queda en el historial de commits, y hay que reescribirlo antes de publicar.

## 6. Tipografía

El diseño usa Poppins y, si no está instalada, Inter. Para que el PDF use Poppins, instálala en el equipo y vuelve a ejecutar `npm run pdf`.
