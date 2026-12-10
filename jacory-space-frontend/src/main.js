import { ViteSSG } from 'vite-ssg'
import '@fontsource/anton/400.css'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import 'lenis/dist/lenis.css'
import './style.css'
import App from './App.vue'
import { routes } from './router'
import { i18n } from './i18n'
import { getAllPostMeta } from './lib/blog/index.js'

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app }) => {
    app.use(i18n)
  },
)

export async function includedRoutes() {
  const posts = await getAllPostMeta()
  const publicPosts = posts
    .filter((post) => post.slug !== '999-markdown-parser-fixture')
    .map((post) => `/blog/${post.slug}`)

  return ['/blog', ...publicPosts]
}
