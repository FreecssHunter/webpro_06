# 管理者向け仕様書

- GitHubリポジトリ：https://github.com/FreecssHunter/webpro_06

## 概要

ビーニー，アクセサリー，ゲームの3つのアプリを，1つのサーバ（`app9.js`）で動かします．
起動は1回でよく，3つとも同時に使えます．

## 必要なもの

- Node.js（v22 で動作を確認しています）
- npm（Node.js と一緒に入ります）
- 使用するパッケージ：express，ejs（`package.json` に記載済み）

## インストール

```
git clone https://github.com/FreecssHunter/webpro_06.git
cd webpro_06
npm install
```

## 起動

```
node app9.js
```

`Example app listening on port 8080!` と表示されたら起動しています．
`npm start` では見本の `app4.js` が起動するので，必ず上のコマンドを使ってください．

## 起動の確認

次のURLを開き，それぞれ3件の一覧が表示されることを確認します．

- http://localhost:8080/biinii
- http://localhost:8080/accessory
- http://localhost:8080/game

## 停止

起動したターミナルで `Ctrl + C` を押します．

## データの管理

- データはサーバの変数に入っていて，ファイルやデータベースには保存されません．
- 停止または再起動すると，追加・編集・削除した内容は消え，初期データ（各3件）に戻ります．
- 初期データを変えるときは，`app9.js` の配列 `biinii`，`accessory`，`game` を書き換えて再起動します．
- 登録，更新，削除をすると，その時点の全データがターミナルに表示されます．

## 設定の変更

ポート番号を変えるときは，`app9.js` の最後にある `app.listen(8080, …)` の `8080` を書き換えて再起動します．

## 安全上の注意

- ログイン機能はありません．アクセスできる人は誰でも編集・削除できます．
- 授業用のアプリなので，インターネットには公開しないでください．

## 困ったとき

症状 | 原因 | 対処
-|-|-
`EADDRINUSE` と表示される | 8080番を別のサーバが使っている | 他の `node app*.js` を停止するか，ポート番号を変える
`Cannot find module 'express'` と表示される | パッケージが入っていない | `npm install` を実行する
`Cannot GET /biinii` と表示される | 別の見本のサーバが動いている | 停止して `node app9.js` で起動し直す
変更したコードが反映されない | 再起動していない | 停止して起動し直す
