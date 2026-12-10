import Blog from '../views/Blog.vue'
import BlogPost from '../views/BlogPost.vue'

export const routes = [
  {
    path: '/',
    redirect: '/blog'
  },
  {
    path: '/blog',
    name: 'Blog',
    component: Blog
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: BlogPost
  }
]
