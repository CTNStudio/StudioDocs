import { defineConfig } from "vitepress";
import { nav } from './nav.mts'
import { sidebar } from "./sidebar.mts";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  head: [
     [
      'link',
      { rel: 'preconnect', href: 'https://fontsapi.zeoseven.com/69/main/result.css' }
    ],[
      'link',
      { rel: 'preconnect', href: 'https://fontsapi.zeoseven.com/448/main/result.css' }
    ],
  ],
  srcDir: "docs",
  lang: "zh-CN",

  title: "星屹文档",

  description: "一个包含 Minecraft 开发文档的站点",
  themeConfig: {
    logo: "/favicon.ico",
    // https://vitepress.dev/reference/default-theme-config
    langMenuLabel: "切换语言",
    darkModeSwitchLabel: "主题",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    sidebarMenuLabel: "菜单",
    outline: { level: [2, 3], label: "目录" },
    returnToTopLabel: "返回顶部",
    lastUpdated: { text: "更新于" },
    docFooter: { prev: "上一篇", next: "下一篇" },
    nav: nav,
    sidebar: sidebar,
    socialLinks: [{ icon: "github", link: "https://github.com/CTNStudio" }],
    notFound: {
      title: "页面未找到",
      quote: "你来到了没有知识的荒原…",
      linkText: "返回首页",
    }
  },
});
