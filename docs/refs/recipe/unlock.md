# 配方解锁
当玩家符合某些标准时，**配方解锁**机制会在配方书中解锁该配方，允许玩家查看其具体合成方式。

## 属性
|名称       |默认值 |类型 |描述 |
|:----------|:-------------|:----|:-----------|
| context | *未设置* | 字符串 | 解锁配方的上下文 |
| item | *未设置* | 字符串 | 必须获得才能解锁配方的物品 | 

## 配方解锁上下文

以下是所有可用的配方解锁上下文：

- AlwaysUnlocked：始终解锁配方
- PlayerInWater：玩家在水中时解锁配方
- PlayerHasManyItems：玩家拥有许多物品时解锁配方
- None：无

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
    "unlock": [ // [!code focus]
      {  // [!code focus]
        "item": "minecraft:iron_ingot" // [!code focus]
      }, // [!code focus]
      { // [!code focus]
        "item": "minecraft:iron_block" // [!code focus]
      } // [!code focus]
    ], // [!code focus]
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
