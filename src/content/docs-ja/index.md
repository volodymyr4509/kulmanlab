---
title: KulmanLab CAD — コマンドリファレンス
description: KulmanLab CAD コマンドリファレンス — 図形描画・編集・注釈・レイヤー・計測・ファイル操作のすべてのコマンドを網羅したガイド。
keywords: [KulmanLab, KulmanLab CAD, CADコマンド, 無料ブラウザCAD, DXFエディタ オンライン, 描画コマンド, kulmanlab コマンド]
group: overview
order: 1
---

# KulmanLab CAD — コマンドリファレンス

**KulmanLab CAD** コマンドリファレンスへようこそ。[KulmanLab CAD](https://kulmanlab.com) はインストール不要で DXF ファイルの作図・編集・エクスポートができる、無料のブラウザ型 CAD ツールです。サイドバーからパネルごとにコマンドを参照できます。

## 図形

| コマンド | 機能 |
|---------|------|
| [Line](./commands/line/) | 2 点間に直線を描く |
| [Polyline](./commands/polyline/) | 複数セグメントの開いたパスを描く |
| [Rectangle](./commands/rectangle/) | 軸平行な長方形を描く |
| [Polygon](./commands/polygon/) | 中心または辺から正多角形を描く |
| [Circle](./commands/circle/) | 中心と半径または直径、あるいは 2 点または 3 点から円を描く |
| [Arc](./commands/arc/) | 3 点を通る円弧、または始点・中心・終点・角度・長さ・方向・半径から円弧を描く |
| [Ellipse](./commands/ellipse/) | 中心と 2 軸で楕円を描く |
| [Hatch](./commands/hatch/) | クリックした点を囲む領域をパターンで塗りつぶす |
| [Spline CV](./commands/spline-cv/) | コントロール頂点を配置してスプラインを描く |
| [Spline Fit](./commands/spline-fit/) | クリック点を通過するスプラインを描く |
| [Point](./commands/point/) | クリックまたは入力した位置に点を置く |
| [Point Divide](./commands/point-divide/) | オブジェクトを等しい長さに分ける点を置く |
| [Point Interval](./commands/point-interval/) | オブジェクトに沿って一定間隔で点を置く |

## 編集

| コマンド | 機能 |
|---------|------|
| [Move](./commands/move/) | 選択エンティティを新しい位置に移動する |
| [Copy](./commands/copy/) | 選択エンティティを新しい位置に複製する |
| [Rotate](./commands/rotate/) | 基点を中心に選択エンティティを回転する |
| [Mirror](./commands/mirror/) | 軸を基準に選択エンティティを鏡像複製する |
| [Scale](./commands/scale/) | 基点を中心に選択エンティティを拡大縮小する |
| [Align](./commands/align/) | 点のペアを使ってエンティティを移動・回転・任意で拡大縮小する |
| [Stretch](./commands/stretch/) | 選択窓の内側の点を移動し、残りはそのままにする |
| [Delete](./commands/delete/) | 選択エンティティを図面から削除する |
| [Trim](./commands/trim/) | 直線・円弧・円・楕円・ポリライン・スプラインを交点でトリムする |
| [Extend](./commands/extend/) | 直線・円弧・楕円・開いたポリラインを最も近い境界まで延長する |
| [Offset](./commands/offset/) | 指定距離で平行コピーを作成する |
| [Fillet](./commands/fillet/) | 2 直線・円弧・円・ポリラインセグメントの角を接線円弧で丸める |
| [Chamfer](./commands/chamfer/) | 2 直線またはポリラインの角を斜め直線で切り取る |
| [Explode](./commands/explode/) | ポリラインを線と円弧に、ブロックを描かれている図形に分解 |
| [Clipboard Copy](./commands/clipboard-copy/) | 選択範囲をシステムのクリップボードにコピーする |
| [Clipboard Paste](./commands/clipboard-paste/) | システムのクリップボードからエンティティを貼り付ける |
| [Undo](./commands/undo/) | 直前の操作を取り消す |
| [Redo](./commands/redo/) | 取り消した操作をやり直す |
| [Array Grid](./commands/array-grid/) | 選択エンティティを行と列の長方形グリッドに複製する |
| [Array Polar](./commands/array-polar/) | 中心点の周りにオブジェクトを繰り返す |

## 注釈

| コマンド | 機能 |
|---------|------|
| [Text](./commands/text/) | キャンバスにテキストラベルを配置する |
| [Leader](./commands/leader/) | 矢印とテキストを持つ引出線注釈を描く |
| [LeaderAdd](./commands/leader-add/) | 既存の引出線にアームを追加する |
| [LeaderRemove](./commands/leader-remove/) | 既存の引出線からアームを削除する |
| [Dimension Linear](./commands/dim-linear/) | 水平または垂直寸法を追加する |
| [Dimension Aligned](./commands/dim-aligned/) | 2 点に整列した寸法を追加する |
| [Dimension Continue](./commands/dim-continue/) | 直前の寸法から連続寸法を追加する |
| [Dimension Radius](./commands/dim-radius/) | 円または円弧に半径寸法を追加する |
| [Dimension Diameter](./commands/dim-diameter/) | 円または円弧に直径寸法を追加する |
| [Dimension Angular](./commands/dim-angular/) | 2 直線・円弧・円に角度寸法を追加する |

## レイヤー

| コマンド | 機能 |
|---------|------|
| [LayerManager](./commands/layer-manager/) | レイヤーを追加し、各レイヤーのフリーズ・ロック・プロット・色・線幅・線種を編集する |
| [LayerMakeCurrent](./commands/layer-make-current/) | クリックしたエンティティのレイヤーをカレントレイヤーに設定する |
| [LayerMatch](./commands/layer-match/) | 選択エンティティをソースエンティティのレイヤーに合わせて変更する |
| [LayerIsolate](./commands/layer-isolate/) | 選択エンティティのレイヤー以外をすべてフリーズする |
| [LayerUnfreezeAll](./commands/layer-unfreeze-all/) | すべてのレイヤーを一括でフリーズ解除する |
| [Isolate](./commands/isolate/) | 選んだオブジェクト以外をすべて非表示にする |
| [Hide](./commands/hide/) | 選んだオブジェクトを非表示にする |
| [Unisolate](./commands/unisolate/) | Isolate と Hide で非表示にしたものをすべて表示する |

## レイアウト

| コマンド | 機能 |
|---------|------|
| [ViewportRectangle](./commands/viewport-rectangle/) | 2 点を指定してペーパーレイアウトにビューポートを作成する |
| [ViewportCopy](./commands/viewport-copy/) | ビューポートを新しい位置に複製する |
| [PageManager](./commands/page-manager/) | レイアウトの用紙サイズと尺度を編集する |

## ブロック

| コマンド | 機能 |
|---------|------|
| [Block Create](./commands/block-create/) | オブジェクトからブロックを作成 |
| [Block Insert](./commands/block-insert/) | 図面のブロックのプレビューから選んだブロックを配置 |

## ナビゲーション

| コマンド | 機能 |
|---------|------|
| [Pan](./commands/pan/) | クリックしてドラッグしてビューポートを移動する |
| [Zoom In](./commands/zoom-in/) | ビューポートを拡大する |
| [Zoom Out](./commands/zoom-out/) | ビューポートを縮小する |
| [Fit](./commands/fit/) | すべてのエンティティをビューポートに収める |
| [Object Snap Settings](./commands/object-snap-settings/) | 作図補助設定：オブジェクトスナップ、トラッキング、グリッド、入力を 1 つのウィンドウで |
| [Options](./commands/options/) | テーマ、アクセントカラー、ホバー時の光彩、言語、DXF の単位 |
| [Help](./commands/help/) | 連絡先アドレスと、不具合報告に必要な技術情報 |

## 計測

| コマンド | 機能 |
|---------|------|
| [Measure](./commands/measure/) | カーソル周辺の距離・長さ・角度・面積を読み取る |
| [Distance](./commands/distance/) | 2 点間の距離を計測する |
| [Angle](./commands/angle/) | 3 点間の角度を計測する |
| [Area](./commands/area/) | 多角形の面積と周長を計測する |

## スタイル

| コマンド | 機能 |
|---------|------|
| [Match Properties](./commands/match-properties/) | 色・レイヤーなどのプロパティをエンティティ間でコピーする |
| [Font Manager](./commands/font-manager/) | フォントを閲覧・選択し、カスタム TTF フォントをアップロードする |
| [FontAdd](./commands/font-add/) | カスタム TTF フォントをターミナルから直接アップロードする |
| [Hatch Manager](./commands/hatch-manager/) | hatch パターンライブラリを閲覧し、.pat ファイルをアップロードする |
| [HatchAdd](./commands/hatch-add/) | .pat パターンファイルをターミナルからアップロードする |
| [TextStyle 文字スタイル](./commands/text-style/) | 新しい文字用の名前付き文字スタイルを作成・管理 |
| [LeaderStyle 引き出し線スタイル](./commands/leader-style/) | 名前付きマルチ引出線スタイルを作成・管理 |
| [DimensionStyle 寸法スタイル](./commands/dimension-style/) | 新しい寸法用の名前付きスタイルを作成・管理 |

## ファイル

| コマンド | 機能 |
|---------|------|
| [Import](./commands/import/) | DXF または JSON 図面ファイルを開く（コンピュータまたは Google ドライブから） |
| [New File](./commands/new-file/) | 空白の新しい図面を開始する |
| [File Manager](./commands/file-manager/) | ブラウザに保存された図面を参照、名前変更、または削除する |
| [Print Manager](./commands/print-manager/) | 図面エリアを画像または PDF としてエクスポートする |
| [Share](./commands/share/) | 図面のコピーを開くリンクを、Google ドライブ経由で作る |
| [Export Manager](./commands/export-manager/) | 図面を DXF または JSON で、コンピュータまたは Google ドライブに保存する |
| [WipeStorage](./commands/wipestorage/) | ブラウザストレージからすべての図面を削除する |

## 復旧

非常に大きな座標で作業した後など、起動のたびにアプリがクラッシュする場合は、URL に `?resetKulmanLocalStorage` を追加してすべてのローカルデータを消去できます:

```
https://kulmanlab.com/?resetKulmanLocalStorage
```

このコマンドはブラウザのローカルデータベースからすべてのデータを削除し、アプリが最初に開くサンプル図面を開きます。`?resetKulmanLocalStorage` パラメータは自動的に URL から削除されます。アプリが全く起動しないために [WipeStorage](./commands/wipestorage/) に到達できない場合の最終手段として使用してください。

## コマンドの仕組み

すべてのコマンドは同じパターンに従います:

1. **起動** — ツールバーボタンをクリックするか、画面下部のターミナルにコマンド名を入力します。
2. **プロンプトに従う** — ターミナルに次に必要な入力が表示されます。
3. **完了またはキャンセル** — ほとんどのコマンドは最後の入力後に自動的に終了します。いつでも **Escape** を押してキャンセルできます。

入力するコマンドでは標準の短いエイリアスも使えます。たとえば Line は `L`、Circle は `C`、Trim は `TR`、Explode は `X` です。

## オブジェクトの選択

複数の編集コマンド（Move、Copy、Rotate、Mirror、Scale、Delete）は同じ選択動作を共有します:

- エンティティを**クリック**して選択/選択解除します。
- **右側へのボックス**（何もない場所をクリックし、左から右へ移動してもう一度クリック）は厳密選択 — ボックス内に完全に入っているエンティティのみが選択されます。
- **左側へのボックス**（右から左）は交差選択 — ボックスと交差するエンティティが選択されます。
- **Enter** または **Space** を押して選択を確定し、次のステップに進みます。

コマンドを実行していないときは、**投げ縄**でも選択できます。何もない場所を押して、選びたいものの周りをドラッグします。時計回りに描くと完全に内側にあるものだけ、反時計回りに描くと触れたものも選択されます。既定ではオフです。コントロールバーの **Lasso** トグルでオンにします。
