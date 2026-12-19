# アプリ紹介ページ（apps/）

アプリごとに1ページ。`apps/<アプリ>/index.html` が共通の `apps/app-page.css` を読み、
ページの `<style>` の `:root` で変数を決めて、見た目（地・色・角の丸み・字・影）をそのアプリ本体に合わせる。
トップのアプリ紹介からは、`projects.js` のそのアプリに `"page": "apps/<アプリ>/"` を足すと「くわしく見る」が出る。

## 見た目の決め方

アプリの画面（紹介動画・掲載用画像）とアイコンから取る。アプリのコードに色の決まりがあれば、それを優先する。
取った値と出どころは下の表に残す。

### 化学マスター（apps/kagaku/）

色はアプリのコード（化学マスター本体リポジトリ）で確かめた値（2026-12-19）。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #f2f2f7 | 画面の地 `Color(.systemGroupedBackground)`（`Views/Title/TitleView.swift`） |
| `--surface` | #ffffff | カード `Color(.secondarySystemGroupedBackground)` |
| `--ink` / `--muted` | #1c1c1e / #636366 | 本文の字と補足の字（iOS の標準の字の色に近い値。補足は地の上で 4.5:1 以上） |
| `--accent-fill` | #008189 | 主ボタンの塗り `TealAction.fill`（`Views/TealAction.swift`。白い字と 4.67:1） |
| `--accent-ink` | #007981 | 地の上の字・線 `TealAction.ink` |
| `--accent-soft` | #dff5f6 | 副ボタンの薄い地 `TealAction.soft` |
| `--accent` / `--accent-2` | #00c3d0 / #0088ff | ブランドの帯 `LinearGradient([.teal, .cyan, .blue])` の端の色（iOS 26 の標準色。この Mac の `NSColor.systemTeal`・`systemBlue` で測った値） |
| `--band-bg` | #00c3d0 → #00c0e8 → #0088ff | 同じ帯（タイトルの帯・スプラッシュ）。白い字は載せず、帯の上に白いカードを置く |
| `--pro` / `--pro-ink` | #cb30e0 / #a12ab8 | Pro の札 `Color.purple`（`SettingsView.swift`・`ReferenceHomeView.swift`）。枠には本体の値、字と札の塗りは白い字と 4.5:1 以上にするため同じ色相で濃くした値 |
| `--scr` | #f1f0f5 | 画面写真の上の帯（状態表示）の地。写真の上端の色 |
| 字 | システムの字（-apple-system・ヒラギノ角ゴ） | アプリは SF 標準（`Docs/UI-REDESIGN-2026-09.md` §0） |
| 角の丸み | カード 18px・ボタン 13px・札 999px | 同 §0「角丸はカード 16〜18、ボタン 12〜13、チップ 999」 |

画面写真 `apps/kagaku/img/*.jpg` は assets/chemistry-intro.mp4 の7場面から切り出したもの（写真の四隅に残った動画の枠の暗い欠けは、隣の地の色で埋めた）。
ページの数字（2,990問・模試の回・Pro の中身・体験ラボ16種）は配信中の 2.5.1 のコードとデータで確かめた。版が上がったら合わせて直す。
