import type { DefaultTheme } from "vitepress";

export const sidebar: DefaultTheme.Config["sidebar"] = {
  "/examples/": [
    {
      text: "范例",
      items: [{ text: "自定义音乐唱片", link: "/examples/music-disc" }],
    },
  ],
  tutorials: [
    {
      text: "第一部分·附加包入门",
      collapsed: false,
      items: [
        {
          text: "启程之前",
          link: "/tutorials/beginning/README",
          items: [
            { text: "基础知识", link: "/tutorials/beginning/intro" },
            { text: "认识 JSON", link: "/tutorials/beginning/json" },
            {
              text: "工具与资源",
              link: "/tutorials/beginning/tools-and-resources",
            },
          ],
        },
        {
          text: "于此开始",
          link: "/tutorials/first-addon/README",
          items: [
            { text: "创建项目", link: "/tutorials/first-addon/start" },
            { text: "本地化和国际化", link: "/tutorials/first-addon/I18n" },
            { text: "第一个物品", link: "/tutorials/first-addon/item" },
            { text: "第一个方块", link: "/tutorials/first-addon/block" },
            { text: "实体导论", link: "/tutorials/first-addon/entity" },
            { text: "生成规则", link: "/tutorials/first-addon/spawn-rules" },
            {
              text: "配方和战利品表",
              link: "/tutorials/first-addon/loot-and-recipes",
            },
          ],
        },
      ],
    },
    {
      text: "第二部分·数据驱动概论",
      collapsed: false,
      items: [
        {
          text: "物品进阶",
          link: "/tutorials/item/README",
          items: [
            { text: "物品标签", link: "/tutorials/item/tags" },
            { text: "自定义食品", link: "/tutorials/item/food" },
            { text: "自定义近战武器", link: "/tutorials/item/weapon" },
            { text: "自定义工具", link: "/tutorials/item/tool" },
            { text: "自定义盔甲", link: "/tutorials/item/armor" },
            { text: "自定义陶片", link: "/tutorials/item/pottery-sherd" },
            { text: "自定义物品分组", link: "/tutorials/item/item-catalog" },
            { text: "自定义投掷物", link: "/tutorials/item/projectile" },
          ],
        },
        {
          text: "方块进阶",
          link: "/tutorials/block/README",
          items: [
            { text: "方块标签", link: "/tutorials/block/tag" },
            { text: "自定义方块物品", link: "/tutorials/block/block-item" },
            { text: "自定义方块模型", link: "/tutorials/block/model" },
          ],
        },
        {
          text: "配方进阶",
          link: "/tutorials/recipe/README",
          items: [
            { text: "配方类型", link: "/tutorials/recipe/type" },
            { text: "配方解锁", link: "/tutorials/recipe/unlock" },
          ],
        },
        {
          text: "战利品表进阶",
          link: "/tutorials/loot/README",
          items: [
            { text: "战利品表条件", link: "/tutorials/loot/condition" },
            { text: "战利品表函数", link: "/tutorials/loot/function" },
          ],
        },
        {
          text: "地物",
          link: "/tutorials/feature/README",
          items: [
            { text: "自定义矿石", link: "/tutorials/feature/ore" },
            { text: "简单结构", link: "/tutorials/feature/structure" },
          ],
        },
        { text: "拼图结构", link: "/tutorials/jigsaw/README" },
        { text: "生物群系", link: "/tutorials/biome/README" },
        {
          text: "本地化与国际化进阶",
          link: "/tutorials/i18n/README",
          items: [
            { text: "自定义工具提示", link: "/tutorials/i18n/tooltip" },
            { text: "自定义语言", link: "/tutorials/i18n/language" },
          ],
        },
      ],
    },
    {
      text: "第三部分·脚本 API",
      collapsed: false,
      items: [
        {
          text: "JavaScript 基础",
          link: "/tutorials/scripting/js-intro/README",
          items: [
            { text: "基础语法", link: "/tutorials/scripting/js-intro/basic" },
            {
              text: "数据类型",
              link: "/tutorials/scripting/js-intro/data-type",
            },
            { text: "函数", link: "/tutorials/scripting/js-intro/function" },
            { text: "数组", link: "/tutorials/scripting/js-intro/array" },
            { text: "对象", link: "/tutorials/scripting/js-intro/object" },
            { text: "模块", link: "/tutorials/scripting/js-intro/module" },
          ],
        },
        {
          text: "脚本导论",
          link: "/tutorials/scripting/README",
          items: [
            { text: "创建脚本项目", link: "/tutorials/scripting/start" },
            { text: "事件监听", link: "/tutorials/scripting/event" },
            {
              text: "使用 TypeScript 和自动补全",
              link: "/tutorials/scripting/typescript",
            },
            { text: "故障排除", link: "/tutorials/scripting/trouble-shooting" },
          ],
        },
        {
          text: "脚本进阶",
          link: "/tutorials/scripting/module/README",
          items: [
            { text: "World 类", link: "/tutorials/scripting/module/world" },
            { text: "Entity 类", link: "/tutorials/scripting/module/entity" },
            { text: "Player 类", link: "/tutorials/scripting/module/player" },
            {
              text: "ItemStack 类",
              link: "/tutorials/scripting/module/item-stack",
            },
            { text: "Block 类", link: "/tutorials/scripting/module/block" },
          ],
        },
        { text: "脚本 UI", link: "/tutorials/scripting/ui/README" },
        {
          text: "脚本 V2",
          link: "/tutorials/scripting/v2/README",
          items: [
            {
              text: "自定义组件",
              link: "/tutorials/scripting/v2/custom-component",
            },
            {
              text: "自定义命令",
              link: "/tutorials/scripting/v2/custom-command",
            },
          ],
        },
      ],
    },
  ],
  refs: [
    {
      text: "概述",
      link: "/refs",
    },
    {
      text: "配方",
      collapsed: true,
      items: [
        {
          text: "配方解锁",
          link: "/refs/recipe/unlock",
        },
        {
          text: "配方类型",
          items: [
            {
              text: "酿造混合配方",
              link: "/refs/recipe/types/brewing-mix",
            },
            {
              text: "熔炼配方",
              link: "/refs/recipe/types/furnace",
            },
            {
              text: "有序配方",
              link: "/refs/recipe/types/shaped",
            },
            {
              text: "无序配方",
              link: "/refs/recipe/types/shapeless",
            },
            {
              text: "锻造转换配方",
              link: "/refs/recipe/types/smithing-transform",
            },
            {
              text: "锻造纹饰配方",
              link: "/refs/recipe/types/smithing-trim",
            },
          ],
        },
      ],
    },
    {
      text: "战利品表",
      collapsed: true,
      items: [
        {
          text: "函数",
          link: "/refs/loot/functions",
        },
        {
          text: "条件",
          link: "/refs/loot/conditions",
        },
      ],
    },
    {
      text: "客户端群系",
      collapsed: true,
      items: [
        {
          text: "概述",
          link: "/refs/client-biome",
        },
        {
          text: "组件",
          collapsed: true,
          items: [
            {
              text: "ambient_sounds",
              link: "/refs/client-biome/components/ambient_sounds",
            },
            {
              text: "biome_music",
              link: "/refs/client-biome/components/biome_music",
            },
            {
              text: "fog_appearance",
              link: "/refs/client-biome/components/fog_appearance",
            },
            {
              text: "sky_color",
              link: "/refs/client-biome/components/sky_color",
            },
            {
              text: "water_appearance",
              link: "/refs/client-biome/components/water_appearance",
            },
          ],
        },
      ],
    },
    {
      text: "世界生成",
      collapsed: true,
      items: [
        {
          text: "拼图结构",
          link: "/refs/worldgen/jigsaw-structures",
        },
        {
          text: "拼图结构处理器",
          link: "/refs/worldgen/jigsaw-processors",
        },
        {
          text: "拼图结构结构集",
          link: "/refs/worldgen/jigsaw-structure-sets",
        },
        {
          text: "拼图模板池",
          link: "/refs/worldgen/jigsaw-template-pools",
        },
      ],
    },
    {
      text: "实体",
      collapsed: false,
      items: [
        {
          text: "概述",
          link: "/refs/entity",
        },
        {
          text: "伤害来源",
          link: "/refs/damage-source",
        },
        {
          text: "组件",
          collapsed: false,
          items: [
            {
              text: "移动组件",
              collapsed: true,
              items: [
                {
                  text: "movement.amphibious",
                  link: "/refs/entity/movement-components/movement.amphibious",
                },
                {
                  text: "movement.basic",
                  link: "/refs/entity/movement-components/movement.basic",
                },
                {
                  text: "movement.dolphin",
                  link: "/refs/entity/movement-components/movement.dolphin",
                },
                {
                  text: "movement.fly",
                  link: "/refs/entity/movement-components/movement.fly",
                },
                {
                  text: "movement.generic",
                  link: "/refs/entity/movement-components/movement.generic",
                },
                {
                  text: "movement.glide",
                  link: "/refs/entity/movement-components/movement.glide",
                },
                {
                  text: "movement.hover",
                  link: "/refs/entity/movement-components/movement.hover",
                },
                {
                  text: "movement.jump",
                  link: "/refs/entity/movement-components/movement.jump",
                },
                {
                  text: "movement.skip",
                  link: "/refs/entity/movement-components/movement.skip",
                },
                {
                  text: "movement.sway",
                  link: "/refs/entity/movement-components/movement.sway",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      text: "物品组件",
      collapsed: true,
      items: [
        {
          text: "allow_off_hand",
          link: "/refs/item/components/allow_off_hand",
        },
        {
          text: "block_placer",
          link: "/refs/item/components/block_placer",
        },
        {
          text: "bundle_interaction",
          link: "/refs/item/components/bundle_interaction",
        },
        {
          text: "can_destroy_in_creative",
          link: "/refs/item/components/can_destroy_in_creative",
        },
        {
          text: "cooldown",
          link: "/refs/item/components/cooldown",
        },
        {
          text: "custom_components",
          link: "/refs/item/components/custom_components",
        },
        { text: "damage", link: "/refs/item/components/damage" },
        { text: "digger", link: "/refs/item/components/digger" },
        {
          text: "display_name",
          link: "/refs/item/components/display_name",
        },
        {
          text: "durability",
          link: "/refs/item/components/durability",
        },
        {
          text: "enchantable",
          link: "/refs/item/components/enchantable",
        },
        {
          text: "entity_placer",
          link: "/refs/item/components/entity_placer",
        },
        { text: "food", link: "/refs/item/components/food" },
        { text: "fuel", link: "/refs/item/components/fuel" },
        { text: "glint", link: "/refs/item/components/glint" },
        {
          text: "hand_equipped",
          link: "/refs/item/components/hand_equipped",
        },
        {
          text: "hover_text_color",
          link: "/refs/item/components/hover_text_color",
        },
        { text: "icon", link: "/refs/item/components/icon" },
        {
          text: "interact_button",
          link: "/refs/item/components/interact_button",
        },
        {
          text: "liquid_clipped",
          link: "/refs/item/components/liquid_clipped",
        },
        {
          text: "max_stack_size",
          link: "/refs/item/components/max_stack_size",
        },
        {
          text: "projectile",
          link: "/refs/item/components/projectile",
        },
        { text: "rarity", link: "/refs/item/components/rarity" },
        { text: "record", link: "/refs/item/components/record" },
        {
          text: "repairable",
          link: "/refs/item/components/repairable",
        },
        { text: "shooter", link: "/refs/item/components/shooter" },
        {
          text: "should_despawn",
          link: "/refs/item/components/should_despawn",
        },
        {
          text: "stacked_by_data",
          link: "/refs/item/components/stacked_by_data",
        },
        {
          text: "storage_item",
          link: "/refs/item/components/storage_item",
        },
        { text: "tags", link: "/refs/item/components/tags" },
        {
          text: "throwable",
          link: "/refs/item/components/throwable",
        },
        {
          text: "use_animation",
          link: "/refs/item/components/use_animation",
        },
        {
          text: "use_modifiers",
          link: "/refs/item/components/use_modifiers",
        },
        {
          text: "wearable",
          link: "/refs/item/components/wearable",
        },
      ],
    },
    {
      text: "方块组件",
      collapsed: true,
      items: [
        {
          text: "breathability",
          link: "/refs/block/components/breathability",
        },
        {
          text: "collision_box",
          link: "/refs/block/components/collision_box",
        },
        {
          text: "crafting_table",
          link: "/refs/block/components/crafting_table",
        },
        {
          text: "custom_components",
          link: "/refs/block/components/custom_components",
        },
        {
          text: "destructible_by_explosion",
          link: "/refs/block/components/destructible_by_explosion",
        },
        {
          text: "destructible_by_mining",
          link: "/refs/block/components/destructible_by_mining",
        },
        {
          text: "display_name",
          link: "/refs/block/components/display_name",
        },
        {
          text: "flammable",
          link: "/refs/block/components/flammable",
        },
        {
          text: "friction",
          link: "/refs/block/components/friction",
        },
        {
          text: "geometry",
          link: "/refs/block/components/geometry",
        },
        {
          text: "item_visual",
          link: "/refs/block/components/item_visual",
        },
        {
          text: "light_dampening",
          link: "/refs/block/components/light_dampening",
        },
        {
          text: "loot",
          link: "/refs/block/components/loot",
        },
        {
          text: "map_color",
          link: "/refs/block/components/map_color",
        },
        {
          text: "material_instances",
          link: "/refs/block/components/material_instances",
        },
        {
          text: "placement_filter",
          link: "/refs/block/components/placement_filter",
        },
        {
          text: "redstone_conductivity",
          link: "/refs/block/components/redstone_conductivity",
        },
        {
          text: "selection_box",
          link: "/refs/block/components/selection_box",
        },
        {
          text: "transformation",
          link: "/refs/block/components/transformation",
        },
      ],
    },
  ],
  tools: [],
};
