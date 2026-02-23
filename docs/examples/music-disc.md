# 自定义音乐唱片

## 物品行为文件

```json
{
  "format_version": "1.21.60",
  "minecraft:item": {
    "description": {
      "identifier": "命名空间前缀：唱片名字"
    },
    "components": {
      "minecraft:display_name": {
        "value": "%item.record.name\n§7%item.record_唱片名字.desc" //注意这里只是给唱片加一个本地化介绍键名
      },
      "minecraft:icon": "唱片物品用到的纹理",
      "minecraft:rarity": "uncommon", //稀有度，可加可不加
      "minecraft:record": {
        "duration": 100, //你的音乐时长有多少就填多少，比如100就是1分40秒
        "comparator_signal": 15 //输出的红石信号
      },
      "minecraft:tags": {
        "tags": ["minecraft:music_disc"] //这里标签必须是音乐唱片的
      },
      "minecraft:max_stack_size": 1
    } //最大堆叠数
  }
}
```

## 脚本文件

```js
import { system, world, ItemStack } from "@minecraft/server";

const 自定义_唱片 = ["命名空间前缀:自定义_唱片"];

world.beforeEvents.itemUseOn.subscribe((evd) => {
  const { source, itemStack, block } = evd;

  if (block?.typeId !== "minecraft:jukebox") return;
  if (source?.isSneaking) return;

  if (itemStack) {
    if (
      自定义_唱片音乐.includes(itemStack.typeId) &&
      !block?.getComponent("record_player")?.isPlaying()
    ) {
      system.run(() => {
        block.dimension.playSound("record.自定义_唱片音乐", block.location);
        source.runCommand(
          `title @a[r=10] actionbar §d正在播放： 作者名 - 音乐名`,
        );
      });
    } else if (
      自定义_唱片音乐.includes(itemStack.typeId) &&
      block?.getComponent("record_player")?.isPlaying()
    ) {
      system.run(() => {
        source.runCommand(`stopsound @a record.自定义_唱片音乐`);
      });
    }
  }
});

world.beforeEvents.playerInteractWithBlock.subscribe((data) => {
  const block = data.block;
  const player = data.player;
  const isFirstEvent = data.isFirstEvent;

  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;

  if (
    block?.getComponent("record_player").getRecord()?.typeId ===
    "命名空间前缀:自定义_唱片"
  ) {
    system.run(() => {
      player.runCommand(`stopsound @a record.自定义_唱片音乐`);
    });
  }
});

world.beforeEvents.playerBreakBlock.subscribe((data) => {
  const block = data.block;
  const player = data.player;
  const isFirstEvent = data.isFirstEvent;

  // 检查是否是唱片机
  if (block?.typeId !== "minecraft:jukebox") return;

  // 检查玩家是否在潜行
  if (player?.isSneaking) return;

  // 获取唱片机中的唱片
  const recordComponent = block.getComponent("record_player");
  if (!recordComponent) return;

  const record = recordComponent.getRecord();
  if (!record) return;

  // 检查是否播放的是特定唱片并停止音效
  if (record.typeId === "命名空间前缀:自定义_唱片") {
    system.run(() => {
      player.runCommand(`stopsound @a record.自定义_唱片音乐`);
    });
  }
});
```
