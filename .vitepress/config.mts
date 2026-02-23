import { defineConfig } from "vitepress";
import { nav } from './nav.mts'
import { sidebar } from "./sidebar.mts";

// https://vitepress.dev/reference/site-config
export default defineConfig({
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
  },
});
