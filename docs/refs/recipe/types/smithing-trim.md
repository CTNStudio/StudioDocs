---
author: mammerla
ms.author: mikeam
title: "配方文档 - minecraft:recipe_smithing_trim"
description: "Describes the minecraft:recipe_smithing_trim recipe definition"
ai-usage: ai-assisted
ms.service: minecraft-bedrock-edition
ms.date: 02/11/2025 
---

# 配方文档 - 锻造纹饰配方
> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

> [!IMPORTANT]
> 此配方需要至少`1.20.0`的格式版本才可以使用


**锻造纹饰配方**设置了如何使用纹饰模板和材料为盔甲物品添加纹饰图案。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| addition | *未设置* | [附加材料](#附加材料) 项目或字符串 | 要应用的纹饰材料或标签 |
| base | *未设置* | [基础物品](#基础物品) 项目或字符串 | 要添加纹饰的基础盔甲物品或标签 | 
| description | *未设置* | [描述](#描述) 项目 |  |
| tags | *未设置* | 字符串数组 | 指定哪些功能方块可以使用此配方 | 
| template | *未设置* | [模板](#模板) 项目或字符串 | 纹饰模板物品或标签 |

## 描述
|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 |

## 附加材料
> [!NOTE]
> 此项所填物品必须具有标签`minecraft:trim_materials`

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| item | *未设置* | 字符串 | 附加材料的具体物品标识符 | 
| tag | *未设置* | 字符串 | 附加材料的物品标签 |

## 基础物品
> [!NOTE]
> 此项所填物品必须具有标签`minecraft:trimable_armors`

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| item | *未设置* | 字符串 | 基础物品的具体物品标识符 | 
| tag | *未设置* | 字符串 | 基础物品的物品标签 | 

## 模板
> [!NOTE]
> 此项所填物品必须具有标签`minecraft:trim_templates`

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| item | *未设置* | 字符串 | 模板的具体物品标识符 | 
| tag | *未设置* | 字符串 | 模板的物品标签 |

## 范例

```json
{
  "format_version": "1.21.0",
  "minecraft:recipe_smithing_trim": {
    "description": {
      "identifier": "minecraft:smithing_armor_trim"
    },
    "tags": [
      "smithing_table"
    ],
    "template": {
      "tag": "minecraft:trim_templates"
    },
    "base": {
      "tag": "minecraft:trimmable_armors"
    },
    "addition": {
      "tag": "minecraft:trim_materials"
    }
  }
}
```

