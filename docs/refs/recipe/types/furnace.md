# 配方文档 - 熔炼配方

> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

**熔炼配方**定义了如何在熔炉、烟熏炉、高炉或营火中通过熔炼来获得新物品。

## 属性

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| description | *未设置* | [描述](#描述) |  | 
| input | *未设置* | 字符串 | 输入物品，可以是简单的标识符或包含数据值的标识符 |
| output | *未设置* | 字符串 | 输出物品标识符 | 
| tags | *未设置* | 字符串数组 | 指定哪些功能方块可以使用此配方 | 

## 描述

|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| identifier | *未设置* | 字符串 | 此配方的唯一标识符 | 

## 范例
```json
{
  "format_version": "1.12",
  "minecraft:recipe_furnace": {
    "description": {
      "identifier": "minecraft:furnace_beef"
    },
    "tags": [
      "furnace",
      "smoker",
      "campfire"
    ],
    "input": "minecraft:beef",
    "output": "minecraft:cooked_beef"
  }
}
```