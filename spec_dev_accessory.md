# 開発者向け仕様書（アクセサリー）

- GitHubリポジトリ：https://github.com/FreecssHunter/webpro_06
- 対象のアプリ：アクセサリー（`/accessory`）

## 概要

アクセサリーの情報を一覧表示，詳細表示，新規追加，編集・更新，削除するWebアプリケーションです．
Node.js，Express，EJS を使い，データは `app9.js` の配列 `accessory` に保持します．データベースは使いません．

## ファイル構成

ファイル | 役割
-|-
app9.js | サーバの処理（3つのアプリで共通のファイル）
views/accessory.ejs | 一覧ページ
views/accessory_detail.ejs | 詳細ページ
views/accessory_edit.ejs | 編集ページ
views/accessory_delete.ejs | 削除の確認ページ
public/accessory_new.html | 新規登録ページ

## 起動方法

```
npm install
node app9.js
```

起動後，`http://localhost:8080/accessory` を開きます．

## データ構造

配列 `accessory` の1つの要素が，1件のアクセサリーを表します．初期データは3件です．

キー | 項目 | 型 | 内容
-|-|-|-
id | ID | 数値 | サーバが自動で付ける番号．編集では変わらない
name | 呼び名 | 文字列 | 登録・編集フォームで入力する
kind | 種類 | 文字列 | 登録・編集フォームで入力する
material | 素材 | 文字列 | 登録・編集フォームで入力する
color | 色 | 文字列 | 登録・編集フォームで入力する
clothes | 合わせる服 | 文字列 | 登録・編集フォームで入力する

### id と :number の違い

- `id` はデータに付けた番号で，1から始まります．
- `:number` はURLに入る配列の位置で，0から始まります．
- 削除すると後ろのデータの `:number` は1つずつ前にずれますが，`id` は変わりません．
- 新しい `id` は「今ある最大の `id` + 1」です．データが0件のときは1になります．

## ページ遷移図

```mermaid
stateDiagram-v2
[*] --> list
list : /accessory
detail : /accessory/:number
list --> detail:呼び名を押す
detail --> list:一覧に戻るを押す

%% 新規登録
create : /accessory/create
save : POST /accessory
list --> create:追加を押す
create --> save:登録を押す
create --> list:一覧に戻るを押す
save --> list:一覧へリダイレクト

%% 編集・更新
edit : /accessory/edit/:number
update : POST /accessory/update/:number
detail --> edit:編集を押す
edit --> update:更新を押す
edit --> list:一覧に戻るを押す
update --> list:一覧へリダイレクト

%% 削除
confirm : /accessory/delete/:number
remove : POST /accessory/delete/:number
detail --> confirm:削除を押す
confirm --> remove:削除するを押す
confirm --> detail:詳細に戻るを押す
remove --> list:一覧へリダイレクト
```

## HTTPメソッドとリソース名

機能 | メソッド | URL | 表示または遷移先
-|-|-|-
一覧表示 | GET | /accessory | views/accessory.ejs
詳細表示 | GET | /accessory/:number | views/accessory_detail.ejs
登録フォーム | GET | /accessory/create | public/accessory_new.html
登録 | POST | /accessory | 一覧へリダイレクト
編集フォーム | GET | /accessory/edit/:number | views/accessory_edit.ejs
更新 | POST | /accessory/update/:number | 一覧へリダイレクト
削除の確認 | GET | /accessory/delete/:number | views/accessory_delete.ejs
削除 | POST | /accessory/delete/:number | 一覧へリダイレクト

`/accessory/create` は `/accessory/:number` より前に定義します．後に書くと，`create` が `:number` として扱われるためです．

## 各機能の処理

### 一覧表示

配列 `accessory` を `data` として渡し，ID，呼び名，種類を表で表示します．呼び名が詳細ページへのリンクです．

### 詳細表示

`accessory[number]` を取り出し，すべての項目を表示します．編集，削除，一覧へのリンクがあります．

### 新規登録

1. `/accessory/create` から `/public/accessory_new.html` にリダイレクトし，フォームを表示します．
2. フォームは `POST /accessory` に次のパラメータを送ります．
3. サーバは `id` を付けて配列の最後に追加し，一覧へリダイレクトします．

### 編集・更新

1. `/accessory/edit/:number` で，今の値が入ったフォームを表示します．`id` は表示だけで変更できません．
2. フォームは `POST /accessory/update/:number` に次のパラメータを送ります．
3. サーバは該当するデータを書き換え，一覧へリダイレクトします．

### 登録・更新のパラメータ

パラメータ名 | 属性 | 内容 | 必須
-|-|-|-
name | text | 呼び名 | 必須
kind | text | 種類 | 必須
material | text | 素材 | 必須
color | text | 色 | 必須
clothes | text | 合わせる服 | 必須

### 削除

1. 詳細ページの「削除」から `GET /accessory/delete/:number` の確認ページを開きます．この時点では削除しません．
2. 「削除する」を押すと `POST /accessory/delete/:number` を送ります．
3. サーバは `splice` で1件を取り除き，一覧へリダイレクトします．

## エラー時の動作

存在しない `:number` を指定したときは，何も変更せずに一覧へリダイレクトします．

## 制限事項

- データは変数に保持するので，サーバを再起動すると初期データに戻ります．
- 必須の確認はフォームの `required` だけで行い，サーバ側では入力値を検査しません．
- `:number` が数字かどうかは検査しません．
- ログイン機能はなく，アクセスできる人は誰でも編集・削除できます．
- 複数の人が同時に使うと，削除で `:number` がずれ，別のデータを操作することがあります．
