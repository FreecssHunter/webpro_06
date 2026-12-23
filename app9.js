"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ここからビーニー（app5.js の京葉線 /keiyo2 を元に作成）
// id:番号, name:呼び名, look:見た目, thickness:生地の厚さ, comfort:かぶり心地, hardness:生地の硬さ
let biinii = [
  { id:1, name:"いつもの黒", look:"黒の無地で折り返しあり", thickness:"普通", comfort:"ほどよくフィットする", hardness:"やわらかい" },
  { id:2, name:"冬用グレー", look:"グレーの太いリブ編み", thickness:"厚い", comfort:"耳まで隠れて暖かい", hardness:"少し硬い" },
  { id:3, name:"浅めの紺", look:"紺色で丈が短い", thickness:"薄い", comfort:"軽くて締め付けが少ない", hardness:"硬い" },
];

// 一覧
app.get("/biinii", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('biinii', {data: biinii} );
});

// Create（登録フォームの表示）
// 「create」が :number と解釈されないように，/biinii/:number より前に書く
app.get("/biinii/create", (req, res) => {
  res.redirect('/public/biinii_new.html');
});

// Read
app.get("/biinii/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = biinii[ number ];
  // 変更点：存在しない番号のときは一覧に戻す
  if( !detail ) return res.redirect('/biinii');
  res.render('biinii_detail', {id: number, data: detail} );
});

// Delete（確認ページの表示）
// 変更点：見本はすぐに削除するが，先に確認ページを表示する
app.get("/biinii/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = biinii[ number ];
  if( !detail ) return res.redirect('/biinii');
  res.render('biinii_delete', {id: number, data: detail} );
});

// Delete（削除の実行）
// 変更点：確認ページの「削除する」ボタンから POST で呼び出す
app.post("/biinii/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !biinii[ number ] ) return res.redirect('/biinii');
  biinii.splice( number, 1 );
  console.log( biinii );
  res.redirect('/biinii' );
});

// Create（登録の実行）
app.post("/biinii", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 変更点：見本の length + 1 では削除後に id が重複するため，最大の id + 1 にする
  let id = 1;
  for( let row of biinii ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const name = req.body.name;
  const look = req.body.look;
  const thickness = req.body.thickness;
  const comfort = req.body.comfort;
  const hardness = req.body.hardness;
  biinii.push( { id: id, name: name, look: look, thickness: thickness, comfort: comfort, hardness: hardness } );
  console.log( biinii );
  // 変更点：見本の render ではなく一覧へリダイレクトする（再読み込みによる二重登録も防げる）
  res.redirect('/biinii' );
});

// Edit
app.get("/biinii/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = biinii[ number ];
  if( !detail ) return res.redirect('/biinii');
  res.render('biinii_edit', {id: number, data: detail} );
});

// Update
app.post("/biinii/update/:number", (req, res) => {
  // 本来は各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !biinii[ number ] ) return res.redirect('/biinii');
  // id は変更しない
  biinii[ number ].name = req.body.name;
  biinii[ number ].look = req.body.look;
  biinii[ number ].thickness = req.body.thickness;
  biinii[ number ].comfort = req.body.comfort;
  biinii[ number ].hardness = req.body.hardness;
  console.log( biinii );
  res.redirect('/biinii' );
});

// ここからアクセサリー（ビーニーと同じ設計）
// id:番号, name:呼び名, kind:種類, material:素材, color:色, clothes:合わせる服
let accessory = [
  { id:1, name:"銀のチェーン", kind:"ネックレス", material:"シルバー", color:"銀色", clothes:"黒のタートルネック" },
  { id:2, name:"小さめの輪", kind:"イヤリング", material:"真ちゅう", color:"金色", clothes:"白いシャツ" },
  { id:3, name:"革ひもの腕輪", kind:"ブレスレット", material:"革", color:"茶色", clothes:"デニムジャケット" },
];

// 一覧
app.get("/accessory", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('accessory', {data: accessory} );
});

// Create（登録フォームの表示）
// 「create」が :number と解釈されないように，/accessory/:number より前に書く
app.get("/accessory/create", (req, res) => {
  res.redirect('/public/accessory_new.html');
});

// Read
app.get("/accessory/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = accessory[ number ];
  // 変更点：存在しない番号のときは一覧に戻す
  if( !detail ) return res.redirect('/accessory');
  res.render('accessory_detail', {id: number, data: detail} );
});

// Delete（確認ページの表示）
// 変更点：見本はすぐに削除するが，先に確認ページを表示する
app.get("/accessory/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = accessory[ number ];
  if( !detail ) return res.redirect('/accessory');
  res.render('accessory_delete', {id: number, data: detail} );
});

// Delete（削除の実行）
// 変更点：確認ページの「削除する」ボタンから POST で呼び出す
app.post("/accessory/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !accessory[ number ] ) return res.redirect('/accessory');
  accessory.splice( number, 1 );
  console.log( accessory );
  res.redirect('/accessory' );
});

// Create（登録の実行）
app.post("/accessory", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 変更点：見本の length + 1 では削除後に id が重複するため，最大の id + 1 にする
  let id = 1;
  for( let row of accessory ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const name = req.body.name;
  const kind = req.body.kind;
  const material = req.body.material;
  const color = req.body.color;
  const clothes = req.body.clothes;
  accessory.push( { id: id, name: name, kind: kind, material: material, color: color, clothes: clothes } );
  console.log( accessory );
  // 変更点：見本の render ではなく一覧へリダイレクトする（再読み込みによる二重登録も防げる）
  res.redirect('/accessory' );
});

// Edit
app.get("/accessory/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = accessory[ number ];
  if( !detail ) return res.redirect('/accessory');
  res.render('accessory_edit', {id: number, data: detail} );
});

// Update
app.post("/accessory/update/:number", (req, res) => {
  // 本来は各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !accessory[ number ] ) return res.redirect('/accessory');
  // id は変更しない
  accessory[ number ].name = req.body.name;
  accessory[ number ].kind = req.body.kind;
  accessory[ number ].material = req.body.material;
  accessory[ number ].color = req.body.color;
  accessory[ number ].clothes = req.body.clothes;
  console.log( accessory );
  res.redirect('/accessory' );
});

// ここからゲーム（ビーニーと同じ設計）
// id:番号, name:ゲーム名, genre:ジャンル, hardware:機種, howto:遊び方, fun:楽しいところ
let game = [
  { id:1, name:"スーパーマリオブラザーズ", genre:"アクション", hardware:"ファミリーコンピュータ", howto:"敵や穴をよけてゴールを目指す", fun:"隠しブロックや近道を見つけること" },
  { id:2, name:"テトリス", genre:"パズル", hardware:"ゲームボーイ", howto:"落ちてくるブロックを横一列にそろえて消す", fun:"4列をまとめて消したときの爽快感" },
  { id:3, name:"マリオカート8 デラックス", genre:"レース", hardware:"Nintendo Switch", howto:"カートで走り，アイテムを使って順位を競う", fun:"最後まで順位が入れ替わること" },
];

// 一覧
app.get("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('game', {data: game} );
});

// Create（登録フォームの表示）
// 「create」が :number と解釈されないように，/game/:number より前に書く
app.get("/game/create", (req, res) => {
  res.redirect('/public/game_new.html');
});

// Read
app.get("/game/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  // 変更点：存在しない番号のときは一覧に戻す
  if( !detail ) return res.redirect('/game');
  res.render('game_detail', {id: number, data: detail} );
});

// Delete（確認ページの表示）
// 変更点：見本はすぐに削除するが，先に確認ページを表示する
app.get("/game/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = game[ number ];
  if( !detail ) return res.redirect('/game');
  res.render('game_delete', {id: number, data: detail} );
});

// Delete（削除の実行）
// 変更点：確認ページの「削除する」ボタンから POST で呼び出す
app.post("/game/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !game[ number ] ) return res.redirect('/game');
  game.splice( number, 1 );
  console.log( game );
  res.redirect('/game' );
});

// Create（登録の実行）
app.post("/game", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 変更点：見本の length + 1 では削除後に id が重複するため，最大の id + 1 にする
  let id = 1;
  for( let row of game ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const name = req.body.name;
  const genre = req.body.genre;
  const hardware = req.body.hardware;
  const howto = req.body.howto;
  const fun = req.body.fun;
  game.push( { id: id, name: name, genre: genre, hardware: hardware, howto: howto, fun: fun } );
  console.log( game );
  // 変更点：見本の render ではなく一覧へリダイレクトする（再読み込みによる二重登録も防げる）
  res.redirect('/game' );
});

// Edit
app.get("/game/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = game[ number ];
  if( !detail ) return res.redirect('/game');
  res.render('game_edit', {id: number, data: detail} );
});

// Update
app.post("/game/update/:number", (req, res) => {
  // 本来は各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  if( !game[ number ] ) return res.redirect('/game');
  // id は変更しない
  game[ number ].name = req.body.name;
  game[ number ].genre = req.body.genre;
  game[ number ].hardware = req.body.hardware;
  game[ number ].howto = req.body.howto;
  game[ number ].fun = req.body.fun;
  console.log( game );
  res.redirect('/game' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
