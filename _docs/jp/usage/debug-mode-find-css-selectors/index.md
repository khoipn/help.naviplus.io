---
description: デバッグモードは、Navi+ライブラリに組み込まれた軽量ツールセットで、Navi+メニューをより効果的に操作するのに役立ちます。
lang: jp
layout: default
permalink: /jp/docs/usage/debug-mode-find-css-selectors/
title: デバッグモード - CSSセレクターを見つける
---
# デバッグモード - CSSセレクターを見つける

> **Shopify をお使いですか？ このページは不要かもしれません。** Navi+ は **331 の Shopify テーマ**（ハンバーガー、ヘッダー、ロゴ、メインメニュー、検索・カートアイコン）の正しいセレクターをあらかじめ把握しています。Publish ステップ、またはメニュー作成時の「Where should this menu go?」ステップでテーマを選ぶだけで、CSS Selector 欄は自動入力されます。スクリーンショット付きの一覧は [naviplus.io/shopify-themes](https://naviplus.io/shopify-themes/) をご覧ください。以下の手順は、カスタムテーマや一覧にないテーマ、Shopify 以外のサイトの場合のみ必要です。


デバッグモードは、Navi+ライブラリに組み込まれた軽量ツールセットで、Navi+メニューをより効果的に操作するのに役立ちます。

### 1. CSSセレクターを見つける

デバッグモードを有効にするには、次のURL形式を使用します：\
`yourdomain.com#navidebug-on`

あなたのウェブサイトはNavi+デバッグモードに切り替わります。ウェブサイトのさまざまな領域にマウスをホバーさせて、それに対応するCSSセレクターを表示します。カーソルを移動させて、目的のターゲットエリアを正確に特定してください。

効率的に作業するために、以下のキーボードショートカットに注意してください。

**ショートカット 1.** CSSセレクターのコピー

* MacOSでは**⌘+C**、Windowsでは**Ctrl+C**を押して、選択したCSSセレクターをコピーします。

その後、次のために**公開メニュー**設定に貼り付けることができます：

* メガメニュー / Category Grid：ターゲットCSSセレクターの前、後、または置き換えるためにメニューを挿入する
* Hamburger Menu：ターゲットCSSセレクターがクリックまたはタップされたときにHamburger Menuをトリガーする

**ショートカット 2.** セレクターレベル間のナビゲーション

* 親レベルのセレクターに移動するには、
  	* [↑/←]を押すか、Backspaceを押します
* 子レベルのセレクターに移動するには、
  	* [↓/→]を押します

**重要なヒント：** ほとんどの場合、完璧なCSSセレクターをすぐに見つけることはできません。経験に基づくと、次のようにする方が簡単です：

1. 子レベルのセレクターを選択することから始める
2. その後、1〜2の親レベルに移動する（ウェブサイトに視覚的なハイライトが表示されます）
3. ⌘+C（Ctrl+C）を使用してセレクターをコピーする
4. メニュー構成に貼り付けてテストする

時には、メニューイベントをCSSセレクターに挿入、置き換え、またはバインドする際に、望ましいユーザーエクスペリエンスを達成するためにこのプロセスを何度も繰り返す必要があるかもしれません。

#### 1.1. デスクトップでCSSセレクターを見つける

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FlstMiQTp0fQqvJ89jXhD%2FFrame%20210.webp?alt=media&#x26;token=95d6a152-b58b-4894-9cdc-150200fae5e1" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2Fuc7fc7CicJcQ3XNvwDVA%2FFrame%20211.webp?alt=media&#x26;token=84a5c3ad-04bf-4b4e-9c8c-bc334f7f4646" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FuE3IlMcHedAfwQR98YhM%2FFrame%20212.webp?alt=media&#x26;token=e02c2aa2-0792-4811-8005-46a5b7b0b9fe" alt=""><figcaption></figcaption></figure>

#### 1.2. モバイルでCSSセレクターを見つける

モバイルでCSSセレクターを見つけるには、ブラウザでモバイル（レスポンシブ）モードを有効にします。\
次に、ページの任意の場所を右クリックし、次を選択します：

* Chrome: インスペクト
* Safari: 要素を検査
* Firefox: インスペクト
* Edge: インスペクト / 要素を検査

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FK7F58NVYCerBTqG9EWjB%2FFrame%20213.webp?alt=media&#x26;token=2f2c059a-1346-446d-a19f-e2998050791a" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FsNvXhBMniymbZ1tD9c4p%2FFrame%20214.webp?alt=media&#x26;token=257f082d-ff6b-4ce0-8eaa-6160a697a67e" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FJAZm1dPEZrfeqtpNXA8O%2FFrame%20215.webp?alt=media&#x26;token=2847a4ef-e298-4986-9367-36a6abf914d8" alt=""><figcaption></figcaption></figure>
