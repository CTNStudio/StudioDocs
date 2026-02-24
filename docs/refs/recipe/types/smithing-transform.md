# 配方文档 - 锻造转换配方
> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

> [!IMPORTANT]
> 此配方需要至少`1.20.0`的格式版本才可以使用

**锻造转换配方**设置了如何使用锻造模板、基础物品和附加材料来升级物品。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| addition | *未设置* | 字符串 | 用于升级物品的附加材料 |
| base | *未设置* | 字符串 | 要转换的基础物品 |
| description | *未设置* | [描述](#描述) 项目 |  | 
| result | *未设置* | 字符串 | 转换后的产物 |
| tags | *未设置* | 字符串数组 | 指定哪些功能方块可以使用此配方 | 
| template | *未设置* | 字符串 | 需要的锻造模板 |  

其中的一些参数具有特殊限制：

- `addition`只能填`netherite_ingot`（下界合金锭）
- `template`中的物品必须拥有标签`minecraft:transform_templates`
- `base`中的物品必须拥有标签`minecraft:transformable_items`

## 描述

|名称       |默认值 |类型 |描述 
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 |

## 范例
```json
{
  "format_version": "1.12",
  "minecraft:recipe_smithing_transform": {
    "description": {
      "identifier": "minecraft:smithing_netherite_axe"
    },
    "tags": [
      "smithing_table"
    ],
    "template": "minecraft:netherite_upgrade_smithing_template",
    "base": "minecraft:diamond_axe",
    "addition": "minecraft:netherite_ingot",
    "result": "minecraft:netherite_axe"
  }
}
```
