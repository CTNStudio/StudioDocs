# 战利品表函数
以下内容从 bedrock-json-schemas(26.0)、bedrock-samples(26.0)、LeviLamina(1.21.132)、Bedrock WIKI 上摘取并整理
# 概念
## IntRange
指一个拥有 min、max 键且内容为 number 类型的 object
范例：
```jsonc
{
  "max": 5,
  "min": 1
}
```

# Functions
## Set Count
### 参考资料
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_count.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#count)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_count)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_count)
### 描述
设置当前 Entry 里 Item 的数量。count 可以是一个 IntRange，也可以是正整数
*注：bedrock-json-schemas 和 bedrock-samples 里提到存在一个布尔的 add 键，没测出来用途，很诡异*
*经过粗略调查，这个被加入于 1.18.30.32 左右*
*这是 Mojang 的妙妙小参数？*
*看着好像都是出现在战利品箱的，可能是往这方面思考*
### 适用场景（已测试）
方块被玩家挖掘；
### 示例
```jsonc
{
  "function": "set_count",
  "count": {
    "min": 5,
    "max": 7
  }
}
```

## Set Data
### 参考资料
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_data.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#data)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_data)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_data)
### 描述
设置物品的数据值。data 可以是一个 IntRange，也可以是正整数
### 适用场景（已测试）
方块被玩家挖掘；
### 示例
```jsonc
{
  "function": "set_data",
  "data": 2
}
```

## Set Damage
设置物品的耐久度
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_damage.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#durability)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_damage)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_damage)
用法：
```jsonc
{
  "function": "set_damage",
  // 待验证：Bedrock WIKI与MS Learn认为是 0~1 的浮点，而bedrock-json-schemas认为是int | IntRange
  "damage": 0,
  // 待验证：来源bedrock-json-schemas
  "add": true
}
```

## Looting Enchant
有待测试
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/looting_enchant.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#held-tool-looting-enchantment)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#looting_enchant-loot-table-only)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#looting_enchant-loot-table-only)

用法：
```jsonc
{
  "function": "looting_enchant",
  // 待验证：BD WIKI认为是int | IntRange
  // MS Learn 和 bedrock-json-schemas 是 IntRange
  "count": {
    "min": 1,
    "max": 2
  }
}
```

## Enchant with levels
有待测试
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/enchant_with_levels.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#level-based-enchantments)
[Bedrock WIKI Trade Tables](https://wiki.bedrock.dev/loot/trade-tables#enchant-with-levels-function)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#enchant_with_levels)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#enchant_with_levels)
用法：
```jsonc
{
  "function": "enchant_with_levels",
  // 待验证：MS Learn：IntRange; bedrock-json-schemas & BDWIKI：int | IntRange
  "levels": {
    "min": 0,
    "max": 1
  },
  "treasure": false
}
```

## Enchant Book For Trading
有待测试
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/enchant_book_for_trading.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#enchant-for-trading)
[Bedrock WIKI Trade Tables](https://wiki.bedrock.dev/loot/trade-tables#enchant-book-for-trading-function)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#enchant_book_for_trading-trade-table-only)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#enchant_book_for_trading-trade-table-only)
用法：
```jsonc
{
  "function": "enchant_book_for_trading",
  "base_cost": 4,
  "base_random_cost": 12,
  "per_level_cost": 4,
  "per_level_random_cost": 8
}
```

## Enchant Randomly
有待测试
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/enchant_randomly.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#random-enchantments)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#enchant_randomly)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#enchant_randomly)
用法：
```jsonc
{
  "function": "enchant_randomly",
  "treasure": false
}
```

## Furnace Smelt
有待测试
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/furnace_smelt.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#heat-item)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#furnace_smelt-loot-table-only)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/miscellaneoustables?view=minecraft-bedrock-stable#furnace_smelt-loot-table-only)
用法：
```jsonc
{
  "function": "furnace_smelt",
  // 待测试：BD WIKI提到一些quirk，可以注意
  "conditions": [{}]
}
```

## Set Data From Color Index
TODO
::: warning
根据 [Minecraft WIKI](https://minecraft.wiki/w/Minecraft_Wiki:Bedrock_Edition_flattening#Loot_tables)，这个函数被移除
:::
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_data_from_color_index.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#entity-color)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_data_from_color_index)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_data_from_color_index)
用法：
```jsonc
{
  // 注释：这个很可能是和实体的minecraft:color组件相关，待测试
  "function": "set_data_from_color_index"
}
```

## Enchant Random Equipment
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/enchant_random_gear.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#enchant-gear)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#enchant_random_gear)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#enchant_random_gear)
用法：
```jsonc
{
  "function": "enchant_random_gear",
  "chance": 1.0
}
```

## Random Aux Value
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/random_aux_value.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#aux-value)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#random_aux_value)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#random_aux_value)
用法：
```jsonc
{
  "function": "random_aux_value",
  // MS Learn & bedrock-json-schemas： IntRange；BDWIKI：int | IntRange
  "values": {
    "min": 0,
    "max": 2
  }
}
```
## Random Block State
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/random_block_state.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#block-state)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#random_block_state)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#random_block_state)

```jsonc
{
    "function": "random_block_state",
    "block_state": "any_string",
    // BDWIKI：int | IntRange；bedrock-json-schemas & MS Learn：IntRange
    "values": 3
}
```

## Random Dye
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/random_dye.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#random-dyeing)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#random_dye)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#random_dye)
```jsonc
{
    "function": "random_dye"
}
```

## Exploration Map
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/exploration_map.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#exploration-map)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#exploration_map)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/miscellaneoustables?view=minecraft-bedrock-stable#exploration_map)
```jsonc
{
    "function": "exploration_map",
    "destination": "village"
}
```

## Set Banner Details
TODO
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_banner_details.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#banner-type)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_banner_details)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_banner_details)
```jsonc
{
    "function": "set_banner_details",
    // MS Learn（无reference）上面提到似乎可以高度自定义，可以测试一下
    "type": 1
}
```

## Explosion Decay
bedrock-json-schemas：暂无
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#explosion-decay)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#explosion_decay)
Microsoft Learn (Reference)：暂无
```jsonc
{
    "function": "explosion_decay"
}
```

## Set Item Name
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_name.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#name)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_name)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_name)
```jsonc
{
    "function": "set_name",
    // 不支持 rawtext。应该。待测试
    "name": "Cursed Bow"
}
```

## Set Item Lore
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_lore.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#lore)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_lore)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_lore)
```jsonc
{
    "function": "set_lore",
    // 不支持 rawtext。应该。待测试
    "lore": ["", ""]
}
```

## Specific Enchant
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/specific_enchants.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#specific-enchantments)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#specific_enchants)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#specific_enchants)
```jsonc
{
    "function": "specific_enchants",
    // 格式有点复杂，待会看看
    "enchants": [
      {
        "id": "knockback",
        "level": 1
      }
    ]
}
```

## Fill Container
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/fill_container.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#container-contents)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#fill_container)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/miscellaneoustables?view=minecraft-bedrock-stable#fill_container)
```jsonc
{
  "function": "fill_container",
  "loot_table": "loot_tables/chests/simple_dungeon.json"
}
```

## Set Spawn Egg
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_actor_id.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#spawn-eggs)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_actor_id)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_actor_id)
```jsonc
{
  "function": "set_actor_id",
  "id": "sample:cool_entity"
}
```

## Set Book Contents
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_book_contents.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#book-contents)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_book_contents)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/itemmodtables?view=minecraft-bedrock-stable#set_book_contents)
```jsonc
{
    "function": "set_book_contents",
    // 不支持 rawtext
    "title": "",
    // 不支持 rawtext
    "author": "",
    // 支持 rawtext
    "pages": ["", "{`rawtext`:[ {`translate`:`some.text`}]}"]
}
```

## Set Stew Effect
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_stew_effect.json)
Bedrock WIKI：暂无
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_stew_effect)
Microsoft Learn (Reference)：暂无
```jsonc
{
  "function": "set_stew_effect",
  "effects": [
    {
      "id": 1,
      // 疑似可选
      "duration": 0
    }
  ]
}
```

## Set Ominous Bottle
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_ominous_bottle_amplifier.json)
Bedrock WIKI：暂无
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_ominous_bottle_amplifier)
Microsoft Learn (Reference)：暂无
```jsonc
{
  "function": "set_ominous_bottle_amplifier",
  // bedrock-json-schemas：int | IntRange；MS Learn：IntRange
  "amplifier": {
    "min": 0,
    "max": 3
  }
}
```

## Set Armor Trim
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_armor_trim.json)
Bedrock WIKI：暂无
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_armor_trim)
Microsoft Learn (Reference)：暂无
```jsonc
{
  "function": "set_armor_trim",
  "material": "netherite",
  "pattern": "wayfinder"
}
```

## Set Potion
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/set_potion.json)
Bedrock WIKI：暂无
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#set_potion)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/enchantingtables?view=minecraft-bedrock-stable#set_potion)
```jsonc
{
  "function": "set_potion",
  "id": "strong_regeneration"
}
```

## Trader Material Type
[bedrock-json-schemas](https://github.com/Blockception/Minecraft-bedrock-json-schemas/blob/main/source/behavior/loot_tables/functions/trader_material_type.json)
[Bedrock WIKI](https://wiki.bedrock.dev/loot/item-functions#trader-material-type)
[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/documents/lootandtradetablefunctions?view=minecraft-bedrock-stable#trader_material_type)
[Microsoft Learn (Reference)](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/loottablereference/examples/loottabledefinitions/miscellaneoustables?view=minecraft-bedrock-stable#trader_material_type)
```jsonc
{
  "function": "trader_material_type"
}
```