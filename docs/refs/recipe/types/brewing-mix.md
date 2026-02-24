# 配方文档 - 酿造混合配方

> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可


**酿造混合配方**定义了如何在酿造台中通过将基础药水与原料结合来酿造新药水。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| description | *未设置* | [描述](#描述) |
| input | *未设置* | 字符串 | 输入的药水类型 |
| output | *未设置* | 字符串 | 输出的药水类型 |
| reagent | *未设置* | 字符串 | 用于酿造药水的原料 | 
| tags | *未设置* | 字符串数组 | 此配方可用的功能性方块 |

## 描述

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 |

## 范例
```json
{
  "format_version": "1.12",
  "minecraft:recipe_brewing_mix": {
    "description": {
      "identifier": "minecraft:brew_awkward_blaze_powder"
    },
    "tags": [
      "brewing_stand"
    ],
    "input": "minecraft:potion_type:awkward",
    "reagent": "minecraft:blaze_powder",
    "output": "minecraft:potion_type:strength"
  }
}
```
