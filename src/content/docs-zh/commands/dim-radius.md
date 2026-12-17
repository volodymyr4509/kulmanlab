---
title: Dimension Radius命令 — 在 KulmanLab CAD 中标注圆弧和圆的半径
description: Dimension Radius 命令在圆弧或圆上放置以 R 为前缀的径向标注。单击图元，然后移动光标以确定从圆心到圆周的标注线方向。完整支持 DXF 的 DIMENSION 半径实体往返转换。
keywords: [CAD 半径标注, 半径标注命令, 标注圆半径, 圆弧半径标注, R 前缀标注, kulmanlab]
group: markup
order: 7
---

# Dimension Radius

`DimensionRadius`（半径标注，别名 `dra`）命令在圆弧或圆上放置半径标注。箭头位于圆周上从圆心朝向光标的方向，径向引线将它与圆内或圆外的标签连接。标签为 `R<值>`。如果要标注完整直径，请使用[Dimension Diameter](../dim-diameter/)。

## 半径标注的结构

```
  ● （圆心）
   \
    \  R5.00
     \
      ●────── 文字（光标侧）
   （弧点）
```

- **标注线** — 从圆弧上的箭头到光标的径向引线，带一小段水平线承载标签。
- **标签** — `R` 后跟半径值。

## 放置半径标注

1. 在命令行中输入 `DimensionRadius`（或 `dra`），或单击工具栏中的**Dimension Radius** 按钮。
2. **单击圆弧或圆**以选中它。
3. **移动光标**以确定标注线方向 — 弧点跟随从圆心到光标的方向。
4. **单击**以放置标注。

只能选择**圆弧**和**圆**图元。单击任何其他图元类型不会产生任何效果。

## 键盘参考

| 按键 | 操作 |
|-----|--------|
| `Escape` | 取消 |

## Dimension Radius vs Dimension Diameter

| | Dimension Radius | Dimension Diameter |
|---|-----------------|-------------------|
| 测量内容 | 半径（圆心到边缘） | 直径（边缘经圆心到边缘） |
| 标注线 | 从圆弧到标签的径向引线 | 经圆心横跨圆，标签在外时为从圆弧引出的引线 |
| 标签前缀 | `R` | `⌀` |
| 箭头 | 一个（在弧点处） | 标签在内时两个，在外时一个 |
| 最适用于 | 标注曲线特征的一侧 | 标注完整圆形尺寸 |

## 编辑标签 — 简单模式

**双击**已放置的半径标注可在**简单**模式下打开文字编辑器。编辑器预填充当前渲染值（例如 `R5.00`），以便您定位光标并直接编辑。

| 功能 | 行为 |
|---------|-----------|
| Bold / Italic / Font / Height | 一次性应用于**整个**标签 |
| 每字符格式 | 不支持 |
| `Enter` | 提交值并关闭编辑器 |
| 多行 | 不支持 |

请参阅[文字编辑器 — 简单模式](../../interface/text-editor/#简单模式)获取完整参考。

## DXF — DIMENSION 半径实体

半径标注以半径类型几何的 `DIMENSION` 实体保存，存储圆心坐标、弧点位置和测量的半径值。所有属性均可完整往返转换。

## 单位格式与精度

属性窗口中的 **Unit Format** 属性决定测量值的写法：Scientific、Decimal（默认）、Engineering、Architectural、Fractional，或遵循系统数字样式的 System。**Precision** 按所选格式的写法列出其选项——例如 Architectural 和 Fractional 下的英寸分数。DXF 自带的单位格式会被读入，新标注从当前 [DimensionStyle](../dimension-style/) 获取这两项设置。分数写在一行内，不堆叠。

## 标注样式

新标注会复制当前[标注样式](../dimension-style/)，包括箭头、尺寸界线、文字、精度、对齐、间距和边框。数值在创建时复制，因此以后修改样式不会改变已有标注。
