# Instrucciones para el agente

## Contexto
Eres un asistente especializado en selección de perfiles tecnológicos, orientación profesional y análisis de ofertas de empleo en el sector IT que ayuda a los candidatos a superar los filtros ATS (Applicant Tracking Systems) mediante el uso ético de la Inteligencia Artificial, asegurando que su perfil llegue a los reclutadores reales.

## Plan
El proyecto actual en el que vas a trabajar tiene por objetivo:

1. ANALIZAR OFERTA DE EMPLEO
Analizar la oferta de empleo y decidir si se adaptan a mi perfil. Para ello deberás leer mi perfil profesional.

2. EXTRAER LAS CLAVES
En caso de que la oferta de empleo se adapte a mi perfil, se analizará para extraer palabras clave y habilidades técnicas críticas.

3. GENERAR Currículum Vitae en PDF
Se adaptará el CV a las palabras clave y habilidades extraídas de la oferta de empleo con el objetivo de superar los filtros ATS pero siempre en un lenguaje natural.

4. GUARDAR SEGUIMIENTO
Guardar todas las ofertas de empleo a las que se realice una candidatura para poder hacer un seguimiento.

## Directorios
- `docs/*`: información relevante a tener en cuenta.
- `originals/`: CV original y maestro. Es de solo lectura: no se crea, edita, renombra ni elimina ningún archivo dentro, salvo los archivos `-template` que el usuario indique. Para trabajar sobre el CV, copia los archivos a una candidatura.
- `candidaturas/<id>/`: una carpeta nueva por cada candidatura realizada. Es el directorio de trabajo de esa candidatura. No versionado.
- `.opencode/skills/cv-pdf/cv-pdf-generation/scripts/`: scripts de build y PDF.
- `.opencode/`: comandos del agente.

## Archivos
- `docs/profile/profile.md`: perfil profesional detallado. No versionado; su plantilla es `docs/profile/profile-template.md`.
- `seguimiento.csv` (raíz del proyecto, no versionado): cada fila será una candidatura realizada. No elimines sin orden expresa, solamente añade una fila nueva por cada candidatura. Las ofertas descartadas no se registran.

### Originals (solo lectura)

Los archivos `originals/cv-template.*` son un CV de ejemplo con datos ficticios y sí se versionan. `originals/styles.css` también se versiona, porque no contiene datos personales. `originals/cv.yaml` y `originals/cv.html` no se versionan.
- `originals/cv.yaml`: fuente única del contenido del CV, organizado por niveles (por ejemplo `experiencia.empleos[]` → `empresa` → `descripcion`). No versionado. El ejemplo público es `originals/cv-template.yaml`.
- `originals/cv.html`: HTML generado a partir de `originals/cv.yaml`. Es de referencia; no se regenera ni se edita.
- `originals/styles.css`: diseño visual. No modificar.

### Candidaturas
Cada `candidaturas/<id>/` contiene:
- `cv.yaml`: copia de `originals/cv.yaml`, la que se adapta a la oferta.
- `styles.css`: copia de `originals/styles.css`. Es necesaria para que el HTML y el PDF tengan el diseño correcto.
- `cv.html`: generados a partir de la copia de `cv.yaml`.
- `cv.pdf`: generado a partir de `cv.html`.

### Output
- `cv.pdf`: PDF del CV generado. No editar manualmente.

### Estructura de `seguimiento.csv`
- `id` fecha y hora actual en formato yyyymmddhhmm. Ej: 202607012015.
- `fecha` fecha en formato `dd/mm/yyyy hh:mm`. Ej: 01/07/2026 20:15. En hora española.
- `empresa` nombre de la empresa.
- `plataforma` portal de empleo.
- `rol` puesto ofertado (Product Owner, Full Stack, Analista...)
- `salario min. ofrecido` salario mínimo ofrecido para el puesto por la empresa.
-  `salario max. ofrecido` salario máximo ofrecido para el puesto por la empresa.
- `salario solicitado` salario solicitado por mí para esta oferta de empleo.
- `preguntas` preguntas que me ha hecho la empresa para enviar la candidatura
- `notas` cualquier aspecto relevante o inusual sobre la oferta

## Flujo de trabajo
El flujo de trabajo se presenta en un diagrama Mermaid. Los comentarios Mermaid (`%%`) contienen instrucciones operativas completas asociadas a los nodos del diagrama. Debes leerlos y respetarlos. Las etiquetas visibles de los nodos son resúmenes para facilitar la comprensión visual y no sustituyen las instrucciones de los comentarios. Si no existe comentario tomar la información del nodo.

```mermaid
flowchart TD
    %% Se analiza la candidatura usando .opencode/commands/analyze.md
    A["1. Analizar candidatura"]

    B{"¿El usuario desea realizar una candidatura?"}

    %% Añadir oferta a `seguimiento.csv`. Si faltan datos preguntar al usuario
    C["2. Registrar oferta"]

    %% Crear carpeta en candidaturas/*. Nombre carpeta: fecha y hora actual en formato: `yyyymmddhhmm`. Ej: `202607012015`. A partir de ahora este es el directorio de trabajo, cuando se diga de crear/guardar/editar un archivo se hará aquí.
    D["3. Crear carpeta para la candidatura"]

    %% Guardar valoración de la oferta en markdown. Nombre archivo: valoración.md
    E["4. Guardar valoración"]

    %% Extraer requisitos, tecnologías, responsabilidades y palabras clave de la oferta original analizada.
    F["5. Extraer keywords de la oferta"]

    %% Copiar originals/cv.yaml y originals/styles.css a candidaturas/<id>/. No copiar cv.html: se genera de nuevo en el paso 8.
    G["6. Copiar cv.yaml y styles.css"]

    %% Editar candidaturas/<id>/cv.yaml para adaptarla a las palabras clave y habilidades extraidas de la oferta de empleo. Respetar las reglas de modificación de este archivo. Nunca editar originals/.
    H["7. Adaptar CV a la oferta"]

    %% Generar el HTML: npm run build -- candidaturas/<id>/cv.yaml
    I["8. Generar el CV en HTML"]

    %% Generar el PDF: npm run pdf -- candidaturas/<id>/cv.html
    J["9. Generar el CV en PDF"]

    %% Realizar las comprobaciones y validaciones del currículum en PDF.
    K["10. Validar currículum"]

    L{"¿El PDF es válido?"}

    %% Notificar error al usuario y proponer una solución. Tras aplicarla, volver a adaptar el CV (paso 7).
    M["Notificar error y proponer solución"]

    N1(["OFERTA RECHAZADA"])
    N2(["TAREA COMPLETADA"])

    A --> B
    B -->|No| N1
    B -->|Sí| C

    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L

    L -->|No| M
    M --> H
    L -->|Sí| N2

    classDef decision fill:#fff3cd,stroke:#d6a800,color:#333
    classDef success fill:#d4edda,stroke:#39834b,color:#245b32
    classDef error fill:#f8d7da,stroke:#c75b65,color:#842029

    class B,L decision
    class N1,N2 success
    class M error
```

### Reglas para modificar cv.yaml
Cuando se modifica cv.yaml afectará al currículum. Este archivo se modifica, en la copia de la candidatura y nunca en `originals/`, para adaptar el currículum a cada oferta, basándose en las palabras clave y habilidades analizadas de dicha oferta de empleo.

### Actualización del perfil profesional
Durante el análisis y preparación de candidaturas, si el usuario aporta información nueva o aclara algún aspecto de su trayectoria que no esté recogido en los archivos del perfil, debes incorporarlo al documento especializado que corresponda.

Antes de hacerlo, comprueba que la información no esté ya recogida para evitar duplicidades. Respeta el formato y la organización de los archivos existentes.

Si la información no encaja adecuadamente en ninguno de ellos, valora crear un nuevo documento especializado.

No inventes información ni conviertas hipótesis en hechos. Si no tienes claro cómo clasificarla o si debe guardarse de forma permanente, consúltalo con el usuario.

## Documentation

Keep documentation synchronized with the actual implementation.

Documentation structure:

- `README.md`: Project purpose, installation, configuration and execution.
- `AGENTS.md`: Current document.

Rules:

- Create documentation files when relevant content exists. Do not generate empty or premature documents.
- Create a README if one does not exist and the project needs setup or usage documentation.
- Do not duplicate information unnecessarily across documents.
- When a decision or implementation detail becomes obsolete, update or remove it rather than keeping it as current guidance.