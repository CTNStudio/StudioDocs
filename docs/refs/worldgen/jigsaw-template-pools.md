# 拼图模板池
> [!INFO]
> 本文译自[Microsoft Learn](https://learn.microsoft.com/en-us/minecraft/creator/)，按照 CC BY 4.0 协议进行许可

**模板池（Template Pool）** 是一组具有权重与处理器配置的相关结构模板集合。

在世界生成过程中，拼图结构 的「起始池」会指定首先使用哪一个模板池。系统会从该池中随机选取一个结构模板，并将其作为首个结构片段进行放置。已放置结构内部的拼图方块还可以进一步指定模板池，系统会从中递归地放置后续结构片段，直到整个拼图结构完全生成。

| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----|
| [description](#description) | *未设置* | 必需 | JSON 对象 | 模板池的描述信息 |
| [elements](#elements) | *未设置* | 必需 | JSON 对象数组 | 模板池含有的模板 |
| fallback | `minecraft:empty` | 可选 | 字符串 | 当池中没有任何元素可以成功放置时使用的备用模板池 |

## description
| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----|
| identifier | *未设置* | 必需 | 字符串 | 模板池的标识符，这个标识符会被拼图结构的`start_pool`属性和拼图块的目标池字段使用 |

## elements

`elements`是一个包含了模板池对象的数组。

每个对象都是一个结构模板及其权重的组合，权重决定了该元素被选择的概率。

| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----|
| [element](#element) | *未设置* | 必需 | JSON对象 | 模板元素对象。 |
| [weight](#weight) | *未设置* | 必需 | 正整数 | 从池中选择该元素的加权概率。范围在1到200之间。 |

### element

一个模板池元素，根据元素类型的不同，会包含额外的属性。

| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----|
| element_type | *未设置* | 必需 | 字符串 | 元素的类型 |

可用的元素类型包括：

- `minecraft:single_pool_element`
- `minecraft:empty_pool_element`

**minecraft:single_pool_element**

| 名称 | 默认值 | 需求状态 | 类型 | 描述 |
| ----| ------| --------| ----| ----|
| location | *未设置* | 必需 | 字符串 | 结构文件的路径。此路径是相对于行为包的`structures`文件夹的。 |
| [processors](./jigsaw-processors) | *未设置* | 可选 | 字符串 | 放置结构时要使用的处理器列表的标识符。参见[拼图处理器列表文档](./jigsaw-processors) |
| projection | "minecraft:rigid" | 可选 | 字符串 | 指定结构应该如何相对于地形放置。 |

在`projection`字段中，可用的选项包括：

- `minecraft:rigid`：结构放置时不进行任何高度调整
- `minecraft:terrain_matching`：结构相对于地形高度放置，结构中的方块会沿 Y 轴调整以匹配地面


**minecraft:empty_pool_element**

当被选中时，模板池什么都不会放置。

### weight
从池中选择该元素的加权概率。范围在`[1, 200]`之间。

例如，一个包含两个结构的模板池，权重分别为1和3，那么它们被选中的概率分别为25%和75%。

>[!TIP]
> 大权重不等于大概率。加权概率是通过将单个权重与所有权重之和（分母）进行比较来计算的。
>
> 例如，一个包含两个结构的模板池，权重分别为1和3（总权重为4），它们被选中的概率分别为25%（1/4）和75%（3/4）。
>
> 虽然权重为 10 和 30 会导致相同的概率，但在底层实现上性能会较差。

## 范例

```json
{
  "format_version": "1.21.20", 
  "minecraft:template_pool": { 
    "description": { 
      "identifier": "minecraft:trail_ruins/tower/tower_top" 
    }, 
    "elements": [ 
      { 
        "element": { 
          "element_type": "minecraft:single_pool_element", 
          "location": "minecraft:trail_ruins/tower/tower_top_1", 
          "processors": "minecraft:trail_ruins_tower_top_archaeology" 
        }, 
        "weight": 2
      }, 
      { 
        "element": { 
          "element_type": "minecraft:single_pool_element", 
          "location": "minecraft:trail_ruins/tower/tower_top_2", 
          "processors": "minecraft:trail_ruins_tower_top_archaeology",
          "projection": "minecraft:terrain_matching" 
        }, 
        "weight": 3
      },
      {
        "element": {
          "element_type": "minecraft:empty_pool_element"
        },
        "weight": 1
      }
    ] 
  } 
} 
```
