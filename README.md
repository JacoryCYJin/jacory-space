<p align="right">简体中文 · <a href="./README.en.md">English</a> · <a href="./README.ja.md">日本語</a></p>

[![Jacory Space：独立艺术刊物风格的摄影拼贴封面，手中的球体逐渐化作像素，黑白影像与钴蓝色块并置](./assets/readme/cover-v2.png)](https://jacoryspace.top/)

# Jacory Space

### 让想法动起来。

有些想法适合写下来，有些最好亲手做出来。

Jacory Space 是我开在浏览器里的一间个人工作室：把好奇做成工具，把思考写成手记，把反复有效的做法整理成可以带走的配方。

你可以读一篇关于工作与创造的文章。

随便逛逛，也许会发现一个你正好需要的小东西。

**[进来逛逛 ↗](https://jacoryspace.top/)** · [读篇手记](https://jacoryspace.top/blog)

---

## 02 / 今天想做点什么？

| 如果你想…… | 可以从这里开始 |
| --- | --- |
| 找一个值得继续想的问题 | [手记](https://jacoryspace.top/blog)记录产品、AI、工作与学习中的观察，以及还在形成的判断。 |

### 也可以什么都不做，读一会儿

手记里有框架调研，也有更贴近日常的问题：怎样才算好的工作状态？知道得更多，就真的理解了吗？

可以先读 [《好的工作状态，是专注地做有用的事》](https://jacoryspace.top/blog/016-good-work-state)，再顺着文章之间的链接继续走。

## 03 / 为什么把这些放在一起？

一段代码、一张图、一篇笔记，常常来自同一个问题。做着做着，工具会变成作品，笔记会长出方法，方法又会帮我做下一件东西。

我想给这些来回留一个地方。

所以这里会有留白，也会有一些不那么严肃的尝试；会留下做成的东西，也会继续记录思考。**Personal OS** 是我给这种长期积累起的名字。

## 04 / 门开着，还在继续建

这里由 Jacory 持续设计、开发、写作和整理。界面与内容入口提供简体中文、English、日本語，具体资产和文章保留各自的原文。

如果你发现了问题，或者试用后想到一个更有趣的点子，欢迎[开一个 Issue](https://github.com/JacoryCYJin/jacory-space/issues)。

---

<details>
<summary>想看看工作台底下？本地运行与项目文档</summary>

网站使用 Vue 3、Vite / Vite SSG、Tailwind CSS 和 GSAP 构建。文章以 Markdown 管理，公开页面在构建时生成静态 HTML。

在本仓库中运行：

```bash
cd jacory-space-frontend
npm install
npm run dev
```

本地地址为 `http://localhost:3001`。构建使用 `npm run build`，构建后可运行 `npm run preview` 预览。

[前端说明](./jacory-space-frontend/README.md) · [项目文档](./docs/README.md) · [博客 Markdown 写法](./docs/reference/blog-markdown.md)

</details>
