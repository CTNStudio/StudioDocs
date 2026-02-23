# 姘头结构
> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可


**拼图结构（Jigsaw Stucture）**是一种动态的、模块化的结构，由多个通过拼图方块连接的结构模板组成。每个结构模板都包含拼图方块，这些方块充当连接器，定义了它如何与其他模板连接以及连接应该发生在哪里，它们使结构能够通过附加新部件来增长。

从宏观上看，拼图结构的构建始于放置单个模板。其中的任何拼图方块都会被添加到待处理列表中。如果还有额外的迭代深度和待处理的方块需要处理，系统会通过解析这些连接来继续扩展结构。这个递归过程会一直持续，直到达到指定的最大深度，该深度限制了可以添加新部件的次数，从而防止无限增长。

拼图结构在世界中的整体行为和放置由其拼图结构集控制，生成拼图结构的过程可能会相对耗时，具体取决于给定模板中拼图方块的复杂性和数量。


| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----| 
| [description](#description) | *未设置* | 必需 | JSON 对象 | 包含拼图结构标识符的对象 |
| [biome_filters](#biome_filters) | *未设置* | 可选 | JSON 对象数组 | 拼图结构可以在其中生成的生物群系 |
| [step](#step) | *未设置* | 必需 | 字符串 | 指定生成拼图结构的世界生成阶段|
| [terrain_adaptation](#terrain_adaptation) | `"none"` | 可选 | 字符串 | 地形应该如何相对于生成的拼图结构进行调整 |
| start_pool | *未设置* | 必需 | 字符串 | 生成拼图结构时使用的第一个模板池|
| start_jigsaw_name | *未设置* | 可选 | 字符串 | 从`start_pool`中要首先放置的拼图方块的名称 |
| [max_depth](#max_depth) | *未设置* | 必需 | 正整数 | 拼图结构生成的最大递归深度。 |
| [start_height](#start_height) | *未设置* | 必需 | JSON对象 | 拼图结构的`start_pool`应该开始的高度 | 
| [heightmap_projection](#heightmap_projection) | `"none"` | 可选 | 字符串 | 用于计算相对的`start_height` |
| [dimension_padding](#dimension_padding) | `0` | 可选 | 正整数或 JSON 对象 | 维度填充可防止结构在世界的顶部或底部被切断 | 
| [max_distance_from_center](#max_distance_from_center) | `{ "horizontal": 80, "vertical": <整数最大值> }` | 可选 | 正整数或 JSON 对象 | 拼图部件到结构起点的最大水平和垂直距离 |
| [pool_aliases](#pool_aliases) | *未设置* | 可选 | JSON对象数组 | 模板池别名 |
| [liquid_settings](#liquid_settings) | `"apply_waterlogging"` | 可选 | 字符串 | 如何处理与液体重叠的可含水方块 | 


## description


| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
|:----------|:-------------|:------------------|:----|:-----------|
| identifier | *未设置* | 必需 | 字符串 | 拼图结构的标识符，当将结构添加到世界时，结构集会引用此标识符。这也将用于像`/locate`这样的命令中<br><br>必须包含命名空间。除非要覆盖原版物品，否则不能使用`minecraft`命名空间|


## biome_filters

可以生成拼图结构的生物群系。

生物群系过滤器是一种仅在生物群系上迭代的实体过滤器。因此，虽然大多数可用的测试在功能上可用，但在生物群系的上下文中可能并不实用。

> [!IMPORTANT]
> 拼图结构在主世界以外的维度中可能会表现不可预测。我们建议将拼图结构定位到主世界特有的生物群系，以防止它们意外出现在其他维度中。

| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
|:----------|:-------------|:------------------|:----|:-----------|
| subject | `"self"` | 可选 | 字符串 | 此过滤器测试的主体，`biome_filters`需要使用默认值 |
| test | *未设置* | 必需 | 字符串 | 应用于每个生物群系的过滤器测试 | 
| operator | `"=="` | 可选 | 字符串 | 与`value`一起应用的比较操作 | 
| value | *未设置* | 必需 | 可变 | 测试将要使用的数据 | 


```json
"biome_filters": [ 
  { 
    "test": "has_biome_tag", 
    "value": "has_structure_trail_ruins" 
  } 
], 
```

## step

指定结构的在世界中的生成阶段。

相似的世界生成特性通常捆绑在一起，以用于对结构进行排序。

| `step`值 | 顺序 |
|:----------|:-----------|
| `"raw_generation"` | 1 |
| `"lakes"` | 2 |
| `"local_modifications"` | 3 |
| `"underground_structures"` | 4 |
| `"surface_structures"` | 5 |
| `"strongholds"` | 6 |
| `"underground_ores"` | 7 |
| `"underground_decoration"` | 8 |
| `"fluid_springs"` | 9 |
| `"vegetal_decoration"` | 10 |
| `"top_layer_modification"` | 11 |


## terrain_adaptation

地形应该如何相对于生成的拼图结构进行调整。

> `Beard`是用来表示向恰好悬浮在空中的结构下方添加填充方块的行为。

| 值 | 描述 |
|:----------|:-----------|
| `"none"` | 不调整周围方块密度 |
| `"bury"` | 会在结构的所有部分添加周围方块密度，但仅在其起始部分的 Y 轴边界内。这适用于需要将自己埋在地表下，但又希望另一部分能够露出的结构 |
| `"beard_thin"` | 会在结构下方添加周围填充方块，并减少地面上方的方块密度 |
| `"beard_box"` | 会在结构下方添加周围填充方块，并减少结构所占据的整个框内的方块密度 |
| `"encapsulate"` | 会在结构的每个部分周围都添加填充方块 |

## max_depth


生成可以执行的最大递归步数，可用值为`[0, 20]`

例如，一个建造道路的拼图结构，其`max_depth`为 5，那么从起点出发的任何方向上，路径最多只能包含 5 个结构模板的长度。

## start_height

> [!NOTE]
> 这是相对于`heightmap_projection`的偏移量。如果设置了`heightmap_projection`，建议使用[`"absolute"`](#absolute)垂直锚点以便于使用

确定拼图结构的`start_pool`应该开始的偏移量。

### Height Provider Type

The `type` of the the height provider. These values determine the format of the `start_height` JSON Object. That is, the rest of properties of the object.

#### Values

|Value      |Description |
|:----------|:-----------|
| `"constant"` | Constant anchor point.<br>[`start_height`](#start_height) now expects the rest of the parameters to match the [`"constant"`](#constant-height-provider) format. |
| `"uniform"` | Uniform distribution of possible anchor points.<br>Requires that the [`start_height`](#start_height)'s `value` be in the [`"uniform"`](#uniform-height-provider) format. |

#### `"constant"` height provider

When the `type` is `"constant"` it now also expects one vertical anchor point to use as the constant height.

##### Properties
|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| [type](#height-provider-type) | *not set* | Required | String | Determines the rest of the parameters in this JSON Object. |  `"constant"` |
| value | *not set* | Required | JSON Object  | The [Vertical Anchor](#vertical-anchor) to use as the constant height. |  trail_ruins: `{ "absolute": -15 }` |

```json
"start_height": {
  "type": "constant",
  "value": {
    "absolute": 10 
  }, 
},
```

#### `"uniform"` height provider

When the `type` is `"uniform"` it now also expects two vertical anchor points to use as the minimum and maximum heights over which to perform the uniform distribution.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| [type](#height-provider-type) | *not set* | Required | String | Determines the rest of the parameters in this JSON Object. | `"uniform"` |
| min | *not set* | Required | JSON Object | The [Vertical Anchor](#vertical-anchor) to use as the minimum value of the uniform distribution. |  |
| max | *not set* | Required | JSON Object | The [Vertical Anchor](#vertical-anchor) to use as the maximum value of the uniform distribution. |  |

```json
"start_height": {
  "type": "uniform",
  "min": {
    "below_top": 100 
  },
  "max": {
    "below_top": 200
  } 
},
```

## Vertical Anchor

A vertical anchor defines a point in the dimension to offset from. These points are used to define the start height `"value"` or bounds (`"min"` and `"max"`).
There are four types and each has it own individually named property:

#### `"absolute"`

An absolute height. 

#### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| absolute | *not set* | Required | Integer | An absolute height. |  trail_ruins: `-15` |

#### `"above_bottom"`

A relative height above the bottom of the dimension. Must be positive. 

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| above_bottom | *not set* | Required | Positive Integer | A relative height above the bottom of the dimension. |  |

#### `"below_top"`

A relative height below the top of the dimension. Must be positive. 

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| below_top | *not set* | Required | Positive Integer | A relative height below the top of the dimension. |  |

#### `"from_sea"`

A relative height starting at the dimension's sea level.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| from_sea | *not set* | Required | Integer | A relative height starting at the dimensions sea level. |  |


### heightmap_projection

The heightmap that should be used when determining the starting height.

#### Values

|Value      |Description |
|:----------|:-----------|
| `"world_surface"` | Begin generating relative to the first non-air block encountered from the top down. |
| `"ocean_floor"` | Begin generating relative to the first motion-blocking block encountered from the top down. |
| `"none"` | Doesn't perform any heightmap projection and begins generating from a Y of `0`. |

For example:
```json
"heightmap_projection": "ocean_floor",
"start_height": {
  "type": "constant",
  "value": { 
     "absolute": 10 
  }, 
},
```
This JSON indicates that the Jigsaw Structure will begin generating 10 blocks above the ocean floor.

## dimension_padding

Used to specify the padding at the top and bottom of the dimension when placing Jigsaw Structures. Stops the structure from attempting to place blocks where they cannot be placed. This prevents the structure from creating holes in the bedrock or being cut off at the top.

#### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| bottom | `0` | Optional | Positive Integer | Distance in blocks from the bottom of the dimension that may not be used by the Jigsaw Structure. |  |
| top | `0` | Optional | Positive Integer | Distance in blocks from the top of the dimension that may not be used by the Jigsaw Structure. | |

```json
"dimension_padding": {
  "top": 20,
  "bottom": 10
}
```

### max_distance_from_center

Used to specify the max horizontal and vertical distances from the jigsaw pieces to the structure start.

#### Properties
|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| horizontal | `80` | Required | Positive Integer | Max distance in blocks from the jigsaw pieces to the structure start on the horizontal plane. |  |
| vertical | `<integer maximum>` | Optional | Positive Integer | Max distance in blocks from the jigsaw pieces to the structure start on the vertical axis. | |

```json
"max_distance_from_center": {
  "horizontal": 80,
  "vertical": 80
}
```

## pool_aliases 

Used to rewire jigsaw pool connections by redirecting pool references in an individual structure. Done by specifying aliases for Template Pools.  This can allow for themes across a full structure. 

For instance: an alias `chambers/melee`, can be replaced by `chambers/melee/normal`, `chambers/melee/poison` or `chambers/melee/wither` which are specialized Template Pools.

#### Pool Alias Type

The `type` of the pool alias. These values determine the format of each individual pool alias JSON Object. That is, the rest of the properties on the object.
There are three types:

##### Values

|Value      |Description |
|:----------|:-----------|
| `"direct"` | Pool alias for a Direct target.<br>[`pool_aliases`](#pool_aliases) now expects the rest of the parameters to match the [`"direct"`](#direct-pool-alias) format. |
| `"random"` | Pool alias for a Random list of targets.<br>[`pool_aliases`](#pool_aliases) now expects the rest of the parameters to match the [`"random"`](#random-pool-alias) format. |
| `"random_group"` | Pool alias for a RandomGroup of aliases.<br>[`pool_aliases`](#pool_aliases) now expects the rest of the parameters to match the [`"random_group"`](#random_group-pool-alias) format. |

#### `"direct"` pool alias

Pool alias for a Direct target.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| [type](#pool-alias-type) | *not set* | Required | String | Determines the rest of the parameters in this JSON Object. |  `"direct"` |
| alias | *not set* | Required | String | The alias of the Template Pool to replace. |  |
| target | *not set* | Required | String | The Template Pool to substitute when matched. |  |

```json
"pool_aliases" : [
  {
    "type": "direct",
    "alias": "test:trial_chambers/ranged",
    "target": "test:trial_chambers/skeleton"
  },
],
```

#### `"random"` pool alias

Pool alias for a Random list of targets.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| [type](#pool-alias-type) | *not set* | Required | String | Determines the rest of the parameters in this JSON Object. |  `"random"` |
| alias | *not set* | Required | String | The alias of the Template Pool to replace.|  |
| targets | *not set* | Required | JSON Object | A [weighted random list](#weighted-random-item) containing [items](#weighted-random-item) that contain potential Template Pools that will be randomly chosen from when the alias matches. |  |

```json
"pool_aliases": [
  {
    "type": "random",
    "alias": "test:trial_chambers/small_melee",
    "targets": [
      {
        "data": "test:trial_chambers/small_melee/slime",
        "weight": 1
      },
      {
        "data": "test:trial_chambers/small_melee/cave_spider",
        "weight": 1
      },
    ],
  },
],
```

#### `"random_group"` pool alias

Pool alias for a RandomGroup of aliases.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| [type](#pool-alias-type) | *not set* | Required | String | Determines the rest of the parameters in this JSON Object. |  `"random_group"` |
| groups | *not set* | Required | JSON Object | A [weighted random list](#weighted-random-item) containing [items](#weighted-random-item) that contain [pool alias](#pool_aliases) items. The pool alias types can be any valid type except [`random_group`](#random_group-pool-alias). |  |

```json
"pool_aliases": [
  {
	"type": "random_group",
    "groups": [
        {
          "data": [
            {
              "type": "direct",
              "alias": "test:trial_chambers/ranged",
              "target": "test:trial_chambers/skeleton"
            },
            {
              "type": "direct",
              "alias": "test:trial_chambers/slow_ranged",
              "target": "test:trial_chambers/slow_ranged/skeleton"
            }
          ],
          "weight": 1
      },
      {
        "data": [
          {
            "type": "random",
            "alias": "test:trial_chambers/small_melee",
            "targets": [
              {
                "data": "test:trial_chambers/small_melee/slime",
                "weight": 1
              },
              {
                "data": "test:trial_chambers/small_melee/cave_spider",
                "weight": 1
              }
            ]
          }
        ],
        "weight": 1
      }
    ]
  }
],
```

## Weighted Random List

A weighted random list is a collection of [weighted random items](#weighted-random-item) where each item is assigned a specific weight, representing its probability of being selected. The weights determine how likely each item is to be chosen when a random selection is made. Items with higher weights have a greater chance of being selected compared to items with lower weights.

Consider a list of fruits with associated weights:
- Apple: 1
- Banana: 2
- Cherry: 3

The total weight is: 1 + 2 + 3 = 6

The probability of selecting each fruit is:

- Apple: `1/6 ≈ 16.67%`
- Banana: `2/6 ≈ 33.33%`
- Cherry: `3/6 ≈ 50%`

#### Weighted Random Item

Used by [Weighted Random Lists](#weighted-random-list). The `weight` property must be positive. The `data` property can be anything.

##### Properties

|Name       |Default Value |Requirement Status |Type |Description |Example Values |
|:----------|:-------------|:------------------|:----|:-----------|:------------- |
| data | *not set* | Required | JSON Object | The data used when randomly selected. |  |
| weight | *not set* | Required | Positive Integer | The weight of the item relative to the total weight of all items in the list. |  |

See [Weighted Random Lists](#weighted-random-list) for JSON example.

## liquid_settings

确定如何处理浸没在液体中的可含水方块。

| 值 | 描述 |
|:----------|:-----------|
| `"apply_waterlogging"` | 如果可含水方块与现有液体重叠，则使其变为含水状态 |
| `"ignore_waterlogging"` | 不使与现有液体重叠的方块含水 |


## 范例
```json
{ 
  "format_version": "1.21.20", 
  "minecraft:jigsaw": { 
    "description": { 
        "identifier": "minecraft:trail_ruins"
    }, 
    "biome_filters": [ 
      { 
        "test": "has_biome_tag", 
        "value": "has_structure_trail_ruins" 
      } 
    ], 
    "step": "underground_structures", 
    "terrain_adaptation": "bury", 
    "start_pool": "minecraft:trail_ruins/tower", 
    "max_depth": 7, 
    "start_height": {
        "type": "constant",
        "value": { "absolute": -15 }, 
    },
    "heightmap_projection": "world_surface",
    "max_distance_from_center": {
        "horizontal": 80,
        "vertical": 80
    }
  } 
} 
```