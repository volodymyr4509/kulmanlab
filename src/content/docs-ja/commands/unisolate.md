---
title: "Unisolate コマンド — Isolate と Hide で非表示にしたものをすべて表示する"
description: "Unisolate コマンドは、Isolate と Hide で非表示にしたすべてのオブジェクトを再び表示します。"
keywords: ["unisolate CAD", "非表示オブジェクトを表示", "分離を終了", "kulmanlab"]
group: layer
order: 8
---

# Unisolate

`Unisolate` コマンドは、[Isolate](../isolate/) と [Hide](../hide/) で非表示にした**すべてのオブジェクト**を再び表示します。選択もプロンプトもなくすぐに実行され、再び表示されたオブジェクトの数がターミナルに表示されます。

## 使い方

`Unisolate` と入力するか、バーの分離記号の下の一覧から **オブジェクトの選択表示を終了** を選びます。何も非表示でないときは、この項目は薄く表示されます。

## 補足

- 図面を閉じても同じ結果になります。非表示はこのセッションの間だけなので、ファイルを開き直すとすべて表示されます。
- フリーズした画層には影響しません。画層については [LayerUnfreezeAll](../layer-unfreeze-all/) を参照してください。

---

*関連：[Isolate](../isolate/)、[Hide](../hide/)、[LayerUnfreezeAll](../layer-unfreeze-all/)*
