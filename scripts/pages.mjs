import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { JSDOM } from 'jsdom'
import { build } from 'vite'

// GitHub Pages serves directories directly and uses 404.html for unknown paths.
await build({
  build: {
    ssr: 'scripts/render.jsx',
    outDir: 'node_modules/.cache/portfolio',
    emptyOutDir: true,
    copyPublicDir: false,
  },
})
const { paths, render } = await import('../node_modules/.cache/portfolio/render.js')
const template = await readFile('dist/index.html', 'utf8')
for (const path of paths) {
  const output = join('dist', path, path.endsWith('/') ? 'index.html' : '')
  const document = render(path)
  const head = document.match(/<head>(.*?)<\/head>/s)[1]
  const body = document.match(/<body>(.*?)<\/body>/s)[1]
  const html = template
    .replace('<title>David Fatokun</title>', () => head)
    .replace('<div id="root"></div>', () => body)
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}

// Check the actual files GitHub Pages will serve, including the client bundle.
for (const file of await readdir('dist', { recursive: true })) {
  if (!/\.(html|js|css|map)$/i.test(file)) continue
  const content = await readFile('dist/' + file, 'utf8')
  if (/mailto:|[\w.+-]+(?:@|%40)[\w.-]+\.[a-z]{2,}/i.test(content)) {
    throw new Error(`Possible public email address in ${file}`)
  }
}

const contact = await readFile('dist/contact/index.html', 'utf8')
const { window } = new JSDOM(contact)
const form = window.document.forms[0]
if (!form.querySelector('button:disabled')) {
  const fields = new window.FormData(form)
  if (
    form.method !== 'post' ||
    !/^https:\/\/formsubmit\.co\/[\w-]+$/.test(form.action) ||
    fields.get('_captcha') !== 'true'
  ) {
    throw new Error('Contact form requires a public FormSubmit ID and reCAPTCHA')
  }
}

// Vite fingerprints the HTML icon but copies the public manifest as-is.
const manifest = JSON.parse(await readFile('dist/manifest.json', 'utf8'))
manifest.icons[0].src = window.document.querySelector('link[rel="icon"]').href
await writeFile('dist/manifest.json', JSON.stringify(manifest, null, 2))
