#!/usr/bin/env node
/**
 * Genera un HTML a partir de un YAML de contenido.
 * Uso: npm run build -- [entrada.yaml] [salida.html]
 * Por defecto busca cv.yaml en este directorio. La salida, si no se indica,
 * se crea junto a la entrada. Nunca escribe en originals/.
 */
const fs = require('node:fs');
const path = require('node:path');
const YAML = require('yaml');

const projectRoot = path.resolve(__dirname, '../../../../..');
const originalsDir = path.join(projectRoot, 'originals');
function resolveInput(arg) {
  const candidate = arg ? path.resolve(arg) : path.join(__dirname, 'cv.yaml');
  if (!fs.existsSync(candidate)) {
    throw new Error(`No se encuentra el YAML de entrada: ${candidate}\nIndica la ruta: npm run build -- <ruta/cv.yaml>`);
  }
  return candidate;
}

function resolveOutput(arg, input) {
  const output = arg
    ? path.resolve(arg)
    : path.join(path.dirname(input), `${path.basename(input, path.extname(input))}.html`);
  if (output === originalsDir || output.startsWith(originalsDir + path.sep)) {
    throw new Error(`No se puede escribir en originals/: ${output}\nIndica otra ruta de salida.`);
  }
  return output;
}

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function items(list, indent) {
  return list.map((text) => `${indent}<li>${esc(text)}</li>`).join('\n');
}

function photoSrc(foto, output) {
  const relative = path.relative(path.dirname(output), path.join(projectRoot, foto));
  return relative.split(path.sep).join('/');
}

function renderHeader(c, photo) {
  const telefonoHref = c.contacto.telefono.replace(/\s/g, '');
  const image = photo ? `        <img class="photo" src="${esc(photo)}" alt="Foto de ${esc(c.nombre)}">\n` : '';
  return `    <header class="cv-header">
      <div class="header-copy">
${image}        <div class="header-text">
          <p class="eyebrow">${esc(c.etiqueta)}</p>
          <h1 data-agent-editable="name">${esc(c.nombre)}</h1>
          <p class="headline" data-agent-editable="headline">${esc(c.titular)}</p>
        </div>
      </div>
      <div class="contact" aria-label="Datos de contacto">
        <a href="tel:${esc(telefonoHref)}" data-agent-editable="phone">${esc(c.contacto.telefono)}</a>
        <a href="mailto:${esc(c.contacto.email)}" data-agent-editable="email">${esc(c.contacto.email)}</a>
${c.contacto.social ? `        <span data-agent-editable="social">${esc(c.contacto.social)}</span>\n` : ''}
      </div>
    </header>`;
}

function renderProfile(p) {
  return `        <section class="section profile" id="perfil">
          <h2>${esc(p.titulo)}</h2>
          <p data-agent-editable="profile">${esc(p.texto)}</p>
        </section>`;
}

function renderJob(job) {
  return `          <article class="entry" data-agent-editable="${esc(job.id)}">
            <div class="entry-heading">
              <h3>${esc(job.puesto)}</h3>
              <span class="date">${esc(job.periodo)}</span>
            </div>
            <p class="org">${esc(job.empresa)}</p>
            <ul>
${items(job.descripcion, '              ')}
            </ul>
          </article>`;
}

function renderExperience(e) {
  return `        <section class="section experience" id="experiencia">
          <h2>${esc(e.titulo)}</h2>

${e.empleos.map(renderJob).join('\n\n')}
        </section>`;
}

function renderProject(p) {
  return `          <div class="entry compact" data-agent-editable="${esc(p.id)}">
            <div class="entry-heading">
              <h3>${esc(p.nombre)}</h3>
              <span class="date">${esc(p.periodo)}</span>
            </div>
            <p>${esc(p.descripcion)}</p>
          </div>`;
}

function renderProjects(p) {
  return `        <section class="section projects" id="proyectos">
          <h2>${esc(p.titulo)}</h2>
${p.items.map(renderProject).join('\n')}
        </section>`;
}

function renderSkills(c) {
  const groups = c.grupos.map((g) => `          <div class="skill-group" data-agent-editable="${esc(g.id)}">
            <h3>${esc(g.titulo)}</h3>
            <p>${esc(g.texto)}</p>
          </div>`);
  return `        <section class="section" id="competencias">
          <h2>${esc(c.titulo)}</h2>
${groups.join('\n')}
        </section>`;
}

function renderEducation(f) {
  const studies = f.estudios.map((e) => `          <div class="education-item" data-agent-editable="${esc(e.id)}">
            <h3>${esc(e.titulo)}</h3>
            <p>${esc(e.detalle)}</p>
          </div>`);
  return `        <section class="section education" id="formacion">
          <h2>${esc(f.titulo)}</h2>
${studies.join('\n')}
        </section>`;
}

function renderLanguages(i) {
  return `        <section class="section languages" id="idiomas">
          <h2>${esc(i.titulo)}</h2>
          <p data-agent-editable="languages">${esc(i.texto)}</p>
        </section>`;
}

function renderFooter(pie) {
  return `    <footer class="cv-footer">
${pie.map((text) => `      <span>${esc(text)}</span>`).join('\n')}
    </footer>`;
}

function render(cv, output) {
  const photo = cv.cabecera.foto ? photoSrc(cv.cabecera.foto, output) : null;
  return `<!doctype html>
<html lang="${esc(cv.pagina.idioma)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(cv.pagina.descripcion)}">
  <title>${esc(cv.pagina.titulo)}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- Generado desde cv.yaml con npm run build. No editar a mano. -->
  <article class="cv" aria-label="Currículum de ${esc(cv.cabecera.nombre)}">
${renderHeader(cv.cabecera, photo)}

    <div class="cv-grid">
      <main class="primary-column">
${renderProfile(cv.perfil)}

${renderExperience(cv.experiencia)}

${renderProjects(cv.proyectos)}
      </main>

      <aside class="sidebar" aria-label="Competencias, formación e idiomas">
${renderSkills(cv.competencias)}

${renderEducation(cv.formacion)}

${renderLanguages(cv.idiomas)}
      </aside>
    </div>
${cv.pie ? renderFooter(cv.pie) : ''}
  </article>
</body>
</html>
`;
}

function main() {
  const inputPath = resolveInput(process.argv[2]);
  const outputPath = resolveOutput(process.argv[3], inputPath);
  const cv = YAML.parse(fs.readFileSync(inputPath, 'utf8'));
  fs.writeFileSync(outputPath, render(cv, outputPath));
  console.log(`HTML generado: ${outputPath} (desde ${inputPath})`);
}

try {
  main();
} catch (error) {
  console.error('No se pudo generar el HTML:', error.message);
  process.exitCode = 1;
}
