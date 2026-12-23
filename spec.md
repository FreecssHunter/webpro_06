# 開発者向け仕様書

## ビーニー

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> list
list : /biinii
detail : /biinii/:number
list --> detail:呼び名を押す
detail --> list:一覧に戻るを押す

%% 新規登録（元の「？」を埋めた部分）
create : /biinii/create
save : POST /biinii
list --> create:追加を押す
create --> save:登録を押す
create --> list:一覧に戻るを押す
save --> list:一覧へリダイレクト

%% 編集・更新（追記）
edit : /biinii/edit/:number
update : POST /biinii/update/:number
detail --> edit:編集を押す
edit --> update:更新を押す
edit --> list:一覧に戻るを押す
update --> list:一覧へリダイレクト

%% 削除（追記）
confirm : /biinii/delete/:number
remove : POST /biinii/delete/:number
detail --> confirm:削除を押す
confirm --> remove:削除するを押す
confirm --> detail:詳細に戻るを押す
remove --> list:一覧へリダイレクト
```

### 補足

- `:number` は配列の位置（0から始まる）で，データの `id`（1から始まる）とは別の値です．
- `/biinii/create` は `/public/biinii_new.html` にリダイレクトして登録フォームを表示します（京葉線の見本と同じ方式）．
- 存在しない `:number` を指定したときは，一覧にリダイレクトします．

### 処理の一覧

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
