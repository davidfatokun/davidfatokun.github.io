import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App, { pages } from '../src/App'

export const paths = [...pages.map(({ path }) => path), '/404.html']

export function render(path) {
  return renderToString(
    <html lang="en">
      <head />
      <body>
        <div id="root">
          <StaticRouter location={path}>
            <App />
          </StaticRouter>
        </div>
      </body>
    </html>
  )
}
