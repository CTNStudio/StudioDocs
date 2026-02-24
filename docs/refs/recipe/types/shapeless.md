# 配方文档 - 无序配方
> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

**无序配方**设置如何将材料在功能性方块中合成新物品。

与有序配方不同，无序配方不要求材料以特定顺序排列。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| description | *未设置* | [描述](#描述) 项目 |  | 
| group | *未设置* | 字符串 | 配方的组 |
| ingredients | *未设置* | [物品属性](#物品属性) 项目数组 | 配方所需的材料列表 | 
| priority | *未设置* | 整数 | 配方优先级，较低的值具有更高的优先级 | 
| result | *未设置* | [物品属性](#物品属性) 项目或结果数组 | 合成产物 |
| tags | *未设置* | 字符串数组 | 指定哪些功能方块可以使用此配方 | 
| unlock | *未设置* | [解锁](#解锁) 项目数组 | 在配方书中解锁此配方必须满足的条件 | 

## 描述

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 | 

## 物品属性

> [!CAUTION]
> 在 1.20.0 及更高格式版本中，物品属性的`data`字段已被弃用

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| count | *未设置* | 整数 | 所需物品数量 |
| item | *未设置* | 字符串 | 物品标识符 |
| tag | *未设置* | 字符串 | 物品标签，此项在`result`中不可用 |
| data | *未设置* | 整数 | 具有变体的物品的物品数据 |

## 解锁
> 详见：[配方解锁](../unlock.md)

## 范例

```json
{
  "format_version": "1.21.0",
  "minecraft:recipe_shapeless": {
    "description": {
      "identifier": "minecraft:andesite"
    },
    "tags": [
      "crafting_table"
    ],
    "ingredients": [
      {
        "item": "minecraft:stone"
      },
      {
        "item": "minecraft:cobblestone"
      }
    ],
    "unlock": [
      {
        "item": "minecraft:stone"
      },
      {
        "item": "minecraft:cobblestone"
      }
    ],
    "result": {
      "item": "minecraft:andesite",
      "count": 2
    }
  }
}
```
