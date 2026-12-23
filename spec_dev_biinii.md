# 開発者向け仕様書（ビーニー）

- GitHubリポジトリ：https://github.com/FreecssHunter/webpro_06
- 対象のアプリ：ビーニー（`/biinii`）

## 概要

ビーニーの情報を一覧表示，詳細表示，新規追加，編集・更新，削除するWebアプリケーションです．
Node.js，Express，EJS を使い，データは `app9.js` の配列 `biinii` に保持します．データベースは使いません．

## ファイル構成

ファイル | 役割
-|-
app9.js | サーバの処理（3つのアプリで共通のファイル）
views/biinii.ejs | 一覧ページ
views/biinii_detail.ejs | 詳細ページ
views/biinii_edit.ejs | 編集ページ
views/biinii_delete.ejs | 削除の確認ページ
public/biinii_new.html | 新規登録ページ

## 起動方法

```
npm install
node app9.js
```

起動後，`http://localhost:8080/biinii` を開きます．

## データ構造

配列 `biinii` の1つの要素が，1件のビーニーを表します．初期データは3件です．

キー | 項目 | 型 | 内容
-|-|-|-
id | ID | 数値 | サーバが自動で付ける番号．編集では変わらない
name | 呼び名 | 文字列 | 登録・編集フォームで入力する
look | 見た目 | 文字列 | 登録・編集フォームで入力する
thickness | 生地の厚さ | 文字列 | 登録・編集フォームで入力する
comfort | かぶり心地 | 文字列 | 登録・編集フォームで入力する
hardness | 生地の硬さ | 文字列 | 登録・編集フォームで入力する

### id と :number の違い

- `id` はデータに付けた番号で，1から始まります．
- `:number` はURLに入る配列の位置で，0から始まります．
- 削除すると後ろのデータの `:number` は1つずつ前にずれますが，`id` は変わりません．
- 新しい `id` は「今ある最大の `id` + 1」です．データが0件のときは1になります．

## ページ遷移図

```mermaid
stateDiagram-v2
[*] --> list
list : /biinii
detail : /biinii/:number
list --> detail:呼び名を押す
detail --> list:一覧に戻るを押す

%% 新規登録
create : /biinii/create
save : POST /biinii
list --> create:追加を押す
create --> save:登録を押す
create --> list:一覧に戻るを押す
save --> list:一覧へリダイレクト

%% 編集・更新
edit : /biinii/edit/:number
update : POST /biinii/update/:number
detail --> edit:編集を押す
edit --> update:更新を押す
edit --> list:一覧に戻るを押す
update --> list:一覧へリダイレクト

%% 削除
confirm : /biinii/delete/:number
remove : POST /biinii/delete/:number
detail --> confirm:削除を押す
confirm --> remove:削除するを押す
confirm --> detail:詳細に戻るを押す
remove --> list:一覧へリダイレクト
```

## HTTPメソッドとリソース名

機能 | メソッド | URL | 表示または遷移先
-|-|-|-
一覧表示 | GET | /biinii | views/biinii.ejs
詳細表示 | GET | /biinii/:number | views/biinii_detail.ejs
登録フォーム | GET | /biinii/create | public/biinii_new.html
登録 | POST | /biinii | 一覧へリダイレクト
編集フォーム | GET | /biinii/edit/:number | views/biinii_edit.ejs
更新 | POST | /biinii/update/:number | 一覧へリダイレクト
削除の確認 | GET | /biinii/delete/:number | views/biinii_delete.ejs
削除 | POST | /biinii/delete/:number | 一覧へリダイレクト

`/biinii/create` は `/biinii/:number` より前に定義します．後に書くと，`create` が `:number` として扱われるためです．

## 各機能の処理

### 一覧表示

配列 `biinii` を `data` として渡し，ID，呼び名，見た目を表で表示します．呼び名が詳細ページへのリンクです．

### 詳細表示

`biinii[number]` を取り出し，すべての項目を表示します．編集，削除，一覧へのリンクがあります．

### 新規登録

1. `/biinii/create` から `/public/biinii_new.html` にリダイレクトし，フォームを表示します．
2. フォームは `POST /biinii` に次のパラメータを送ります．
3. サーバは `id` を付けて配列の最後に追加し，一覧へリダイレクトします．

### 編集・更新

1. `/biinii/edit/:number` で，今の値が入ったフォームを表示します．`id` は表示だけで変更できません．
2. フォームは `POST /biinii/update/:number` に次のパラメータを送ります．
3. サーバは該当するデータを書き換え，一覧へリダイレクトします．

### 登録・更新のパラメータ

パラメータ名 | 属性 | 内容 | 必須
-|-|-|-
name | text | 呼び名 | 必須
look | text | 見た目 | 必須
thickness | text | 生地の厚さ | 必須
comfort | text | かぶり心地 | 必須
hardness | text | 生地の硬さ | 必須

### 削除

1. 詳細ページの「削除」から `GET /biinii/delete/:number` の確認ページを開きます．この時点では削除しません．
2. 「削除する」を押すと `POST /biinii/delete/:number` を送ります．
3. サーバは `splice` で1件を取り除き，一覧へリダイレクトします．

## エラー時の動作

存在しない `:number` を指定したときは，何も変更せずに一覧へリダイレクトします．

## 制限事項

- データは変数に保持するので，サーバを再起動すると初期データに戻ります．
- 必須の確認はフォームの `required` だけで行い，サーバ側では入力値を検査しません．
- `:number` が数字かどうかは検査しません．
- ログイン機能はなく，アクセスできる人は誰でも編集・削除できます．
- 複数の人が同時に使うと，削除で `:number` がずれ，別のデータを操作することがあります．
