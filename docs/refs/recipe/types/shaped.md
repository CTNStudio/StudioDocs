# 配方文档 - 有序配方

> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

**有序配方**设置了如何将材料按照特定形状放置在工作台中以获得新物品。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| assume_symmetry | *未设置* | 布尔值 | 是否允许将配方水平镜像 |
| description | *未设置* | [描述](#描述) |  |
| group | *未设置* | 字符串 | 配方的组 |
| pattern | *未设置* | 字符串数组 | 物品在工作台中的需要摆出的形状，每个字符串代表一行，每个字符映射到一个/类物品，空格表示空位 |
| key | *未设置* | 字符串或[物品属性](#物品属性) | 将`pattern`中的字符映射到物品 |
| priority | *未设置* | 整数 | 配方优先级，较低的值具有更高的优先级 | 
| result | *未设置* | [物品属性](#物品属性) 项目或结果数组 | 合成产物 |
| tags | *未设置* | 字符串数组 | 指定哪些功能方块可以使用此配方 |
| unlock | *未设置* | [解锁](#unlock) 项目数组 | 在配方书中解锁此配方必须满足的条件。 |

## 描述

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 |

## 物品属性

> [!CAUTION]
> 在 1.20.0 及更高格式版本中，物品属性的`data`字段已被弃用

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| item | *未设置* | 字符串 | 物品标识符 |
| tag | *未设置* | 字符串 | 物品标签，此项在`result`中不可用 |
| data | *未设置* | 整数 | 具有变体的物品的物品数据 |

## 配方解锁
> 详见：[配方解锁](../unlock.md)

## 范例

```json
{
  "format_version": "1.21.0",
  "minecraft:recipe_shaped": {
    "description": {
      "identifier": "minecraft:anvil"
    },
    "tags": [
      "crafting_table"
    ],
    "pattern": [
      "III",
      " i ",
      "iii"
    ],
    "unlock": [
      {
        "item": "minecraft:iron_ingot"
      },
      {
        "item": "minecraft:iron_block"
      }
    ],
    "key": {
      "I": {
        "item": "minecraft:iron_block"
      },
      "i": {
        "item": "minecraft:iron_ingot"
      }
    },
    "result": {
      "item": "minecraft:anvil"
    }
  }
}
```
