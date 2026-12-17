---
title: New File — 在 KulmanLab CAD 中开始空白图形
description: New File 命令清空画布并开始一个全新的空白图形。简单的文件名自动生成并保存到浏览器存储。
keywords: [新建 CAD 文件, 新建图形, 空白画布 CAD, 在线创建新图形, 开始新 DXF, KulmanLab 新建文件, 重置画布, 清空图形, kulmanlab]
group: file
order: 2
---

# New File

**New File** 命令清空画布并开始一个全新的空白图形。唯一的文件名自动生成。

## 如何创建新文件

单击文件面板中的**新建文件**工具栏按钮（新建页面图标）。画布立即清空 — 无提示或确认对话框。

## 新文件包含的内容

新创建的文件开始时包含：

- 画布上**没有图元**。
- **一个默认图层**，名称为 `0`，颜色为白色，线型为 `Continuous`（连续）。
- **一个布局选项卡** `layout1`，为带一个视口的 A4 图纸。
- **自动生成的文件名** `kulman.dxf` — 如果该名称已被占用，则为 `kulman (2).dxf`、`kulman (3).dxf`，……

当前图层、颜色、线型、线宽和样式恢复为默认值，与上一张图纸使用过什么无关。
文件自动保存到浏览器存储，出现在 [File Manager](../file-manager/) 中，并可随时[重命名](../file-manager/#重命名文件)。

## 上一张图纸会保留

**New File** 会直接清空画布而不询问，但不会丢失任何内容：打开中的图纸已保存在浏览器存储中，可从 [File Manager](../file-manager/) 重新打开。如需在浏览器之外保留副本，请[导出](../export-manager/)。

## 何时使用 New File vs Import

| 情况 | 推荐操作 |
|-----------|-------------------|
| 从头开始绘制 | **New File** |
| 打开现有 DXF 或 JSON 文件 | [Import](../import/) |
| 复制图形以处理变体 | [Export Manager](../export-manager/)当前文件，然后[Import](../import/)副本 |

## 相关命令

- [Import](../import/) — 打开现有 DXF 或 JSON 图形
- [Export Manager](../export-manager/) — 在开始新文件前下载图形
- [File Manager](../file-manager/) — 从浏览器存储恢复以前的图形
