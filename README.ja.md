<p align="right"><a href="./README.md">简体中文</a> · <a href="./README.en.md">English</a> · 日本語</p>

[![Jacory Space：手の中の球体がピクセルへと変わる、モノクロ写真とコバルトブルーを重ねた独立アート誌風の表紙](./assets/readme/cover-v2.png)](https://jacoryspace.top/)

# Jacory Space

### アイデアを、動かそう。

書き留めたいアイデアもあれば、手を動かして形にしたいアイデアもある。

Jacory Space は、ブラウザの中に開いた私の小さなアトリエです。好奇心を道具に、考えを手記に、繰り返し役立ったやり方を持ち帰れるレシピにしています。

仕事や創作についての文章を読んだり。

気軽にのぞいてみてください。ちょうど欲しかった小さな何かが、見つかるかもしれません。

**[中をのぞく ↗](https://jacoryspace.top/)** · [手記を読む](https://jacoryspace.top/blog)

---

## 02 / 今日は、何をしてみますか？

| こんな気分なら | ここからどうぞ |
| --- | --- |
| ひとつの問いを、もう少し考えたい | [手記](https://jacoryspace.top/blog)には、プロダクト、AI、仕事、学びについての観察や、考え途中のことを残しています。 |

### 何もつくらず、少し読むだけでも

手記にはフレームワークの調査もあれば、日常に近い問いもあります。良い仕事の状態とは何だろう。知識が増えることと、理解することは同じだろうか。

まずは[「良い仕事の状態とは、役立つことに集中していること」](https://jacoryspace.top/blog/016-good-work-state)（中国語）から。記事同士のリンクをたどって、読み進めることもできます。

## 03 / なぜ、ひとつの場所に？

コードも、画像も、ノートも、同じ問いから生まれることがあります。道具が作品になり、ノートから方法が見つかり、その方法が次の制作を助けてくれる。

そんな行き来を残せる場所が欲しいと思いました。

余白も、少し遊び心のある実験も。できあがったものも、まだ考え途中のことも。こうした積み重ねを、私は **Personal OS** と呼んでいます。

## 04 / 扉は開けたまま、制作中

Jacory がデザイン、開発、執筆、整理を続けています。インターフェースとコンテンツへの入口は簡体字中国語・英語・日本語に対応し、個々の素材や記事はそれぞれの原文で掲載しています。

不具合や、使ってみて浮かんだ面白いアイデアがあれば、[Issue](https://github.com/JacoryCYJin/jacory-space/issues)へどうぞ。

---

<details>
<summary>作業台の下をのぞく：ローカル実行とドキュメント</summary>

Vue 3、Vite / Vite SSG、Tailwind CSS、GSAP を使用しています。記事は Markdown で管理し、公開ページはビルド時に静的 HTML として生成します。

このリポジトリ内で実行：

```bash
cd jacory-space-frontend
npm install
npm run dev
```

ローカルのアドレスは `http://localhost:3001` です。`npm run build` でビルドし、`npm run preview` で出力を確認できます。

[フロントエンドの説明](./jacory-space-frontend/README.md) · [プロジェクト文書](./docs/README.md) · [ブログの Markdown 記法](./docs/reference/blog-markdown.md)

</details>
