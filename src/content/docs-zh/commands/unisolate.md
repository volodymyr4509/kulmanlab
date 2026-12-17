---
title: "Unisolate 命令 — 显示被 Isolate 和 Hide 隐藏的一切"
description: "Unisolate 命令重新显示所有被 Isolate 和 Hide 从视图中移除的对象。"
keywords: ["CAD 结束隔离", "显示隐藏对象", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

`Unisolate`（结束对象隔离）命令重新显示被 [Isolate](../isolate/) 和 [Hide](../hide/) 隐藏的**一切**。它立即运行，无需选择或提示，命令行报告重新显示了多少个对象。

## 使用方法

输入 `Unisolate`，或在控制栏隔离图标下的列表中选择**结束对象隔离**。没有隐藏内容时该项呈灰色。

## 说明

- 关闭图纸也有同样效果：隐藏只在会话内有效，重新打开文件时本来就显示全部。
- 它不影响冻结图层。冻结图层请参见 [LayerUnfreezeAll](../layer-unfreeze-all/)。

---

*相关：[Isolate](../isolate/)、[Hide](../hide/)、[LayerUnfreezeAll](../layer-unfreeze-all/)*
