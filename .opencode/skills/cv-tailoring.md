---
name: CV Tailoring
description: Adapta el texto del currículum(cv.yaml) a una oferta de empleo analizada
---

## 0. Idioma del CV

- Si la oferta está en inglés, el CV se redacta en inglés (`pagina.idioma: "en"`).
- Si la oferta está en español, el CV se redacta en español (`pagina.idioma: "es"`).
- Si la oferta está en español pero la empresa parece internacional, pregunta al usuario antes de redactar.

## 1. Busca en la carpeta de trabajo el archivo `cv.yaml`. Normalmente estarás trabajando en candidaturas/{id}. 

La estructura de este fichero es la siguiente:
### Estructura de `cv.yaml`
- `pagina`: idioma, título y descripción de la página.
- `cabecera`: etiqueta, nombre, titular y `contacto` (telefono, email, social).
- `perfil`: `titulo` y `texto`.
- `experiencia`: `titulo` y `empleos`. Cada empleo tiene `id`, `puesto`, `periodo`, `empresa` y `descripcion` (lista de viñetas).
- `proyectos`: `titulo` e `items` (cada uno con `id`, `nombre`, `periodo`, `descripcion`).
- `competencias`: `titulo` y `grupos` (cada uno con `id`, `titulo`, `texto`).
- `formacion`: `titulo` y `estudios` (cada uno con `id`, `titulo`, `detalle`).
- `idiomas`: `titulo` y `texto`.
- `pie`: lista de textos del pie de página.

Los `id` identifican cada bloque y se convierten en `data-agent-editable` en el HTML. No cambiarlos salvo que se necesite.

## 2. Modifica el texto de `cv.yaml` para adaptarlo a la oferta de empleo analizada cumpliendo las siguientes normas:

### **Fuente y veracidad**
1. Basar las modificaciones del currículum en la información acreditada de `docs/profile/profile.md`.
2. No mentir ni inventar: empresas, fechas, responsabilidades, tecnologías, titulaciones, niveles de idioma ni métricas.
3. Las cifras y resultados solo pueden salir de `docs/profile/profile.md`. Si una afirmación merece un número y no lo tenemos, deja la frase sin cifra y pregunta al usuario.
4. No afirmar dominio profesional de una tecnología si el perfil solo indica experimentación o fundamentos.
5. Conservar los hechos verificables y el sentido de cada experiencia al priorizar información para la oferta.

### Redacción
**Objetivo:** redactar un CV profesional que suene natural, directo y humano. Debe parecer escrito por un profesional que explica su experiencia, no por una IA intentando impresionar.

1. Prioriza la naturalidad y la claridad frente a la sofisticación. Utiliza un lenguaje sencillo y profesional, como el que emplearía una persona en una entrevista.

2. Prioriza los hechos sobre los adjetivos. Explica qué hice, cómo lo hice y con quién, cuando aporte valor. No utilices clichés ni afirmaciones vacías.

3. Utiliza verbos directos y habituales: diseñé, coordiné, desarrollé, revisé, preparé, trabajé. Evita el lenguaje corporativo y las expresiones grandilocuentes.

4. No conviertas acciones sencillas en conceptos abstractos. Evita expresiones como «impulsar», «potenciar», «evolucionar soluciones», «transformar procesos», «desempeñar el rol de» o «dar respuesta a las necesidades».

5. Conserva las palabras y expresiones originales cuando ya sean claras y naturales. No cambies términos solo para que parezcan más profesionales.

6. Sé concreto y fiel a la experiencia real. No inventes responsabilidades, resultados, cifras ni conocimientos. Integra las palabras clave ATS solo cuando encajen naturalmente.

7. Utiliza los tiempos verbales correctamente:
   - Presente para responsabilidades actuales.
   - Pretérito perfecto para trabajos realizados en el puesto actual cuando corresponda.
   - Pretérito indefinido para puestos o etapas anteriores ya finalizados.

8. Escribe frases cortas, evita las repeticiones y procura que cada viñeta aporte información diferente.

**Regla final:** antes de entregar el texto, léelo como si el candidato lo estuviera contando en una entrevista. Si suena artificial, corporativo o forzado, simplifícalo. No busques impresionar con la redacción; deja que la experiencia hable por sí misma.