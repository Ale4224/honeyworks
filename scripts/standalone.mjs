// Bundle the production build as one double-clickable, offline document.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (path) => readFileSync(path, 'utf8')
const home = read('dist/index.html')
const files = home.match(/src="(.+?\.js)"/)
const script = read('dist/' + files[1])
const css = read('dist/' + home.match(/href="(.+?\.css)"/)[1])
const icon = readFileSync('dist/bee.svg').toString('base64')
const notices = [
  'react',
  'react-dom',
  'scheduler',
  'lucide-react',
  '@fontsource-variable/fredoka',
  '@fontsource-variable/nunito',
  '@fontsource/lilita-one',
]
  .map((pkg) => pkg + '\n' + read('node_modules/' + pkg + '/LICENSE'))
  .join('\n\n')
const document = home
  .replace(/<script [^>]+><\/script>/, '')
  .replace('./bee.svg', 'data:image/svg+xml;base64,' + icon)
  .replace(/<link rel="stylesheet".+?>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + script.replace(/<\/script/gi, '<\\/script') + '</script>\n</body>',
  )
  .replace('</html>', () => '<!--\n' + notices.replaceAll('--', '- -') + '\n-->\n</html>')
writeFileSync('Honeyworks.html', document)
writeFileSync('dist/credits.txt', notices)
