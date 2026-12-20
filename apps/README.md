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

### 数極（apps/sugoku/）

色はアプリのコード（MathProblemApp、既定のスキン cyber の `Theme`）で確かめた値（2026-12-19、配信中の v2.6.0）。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #080d1f | 画面の地 `Theme.bg`（`mathproject/Models.swift`） |
| `--surface` | #16203f | カード `Theme.cardBase` |
| `--line` | #2a3a66 | 枠線 `Theme.stroke` |
| `--ink` / `--muted` | #f5f7ff / #8c9cc4 | 字 `Theme.textPrimary`／補足の字 `Theme.textMuted`（地の上で 7:1 ほど） |
| `--accent` / `--accent-ink` | #33e0c4 | 線・強調の字 `Theme.tealBright` |
| `--accent-fill` | #33c9b0 | 主ボタンの塗り `Theme.teal` |
| `--on-accent` | #05241f | ミントの上の字 `Theme.onAccent` |
| `--accent-2` | #33c9b0 | 光の玉の二番めの色。アプリに青の決まりが無いので `Theme.teal` にした |
| `--pro` | #f2c740 | プレミアムの金（`ContentView+Settings.swift`、`Theme.rankGold` と同じ） |
| `--scr` | #050a1e | 画面写真の上の帯の地（紹介動画の上端の色）。講義の写真だけは画面の地 #fcfbf8 |
| 字 | システムの字 | アプリは SF（タイトルとボタンは rounded）。ロゴ「数極」は画像のアイコンで見せる |
| 角の丸み | カード 14px・ボタン 14px | `ContentView+Settings.swift`・`ContentView+Title.swift` の角丸 14 |
| 飾り | 四隅の鉤の枠・「SUGOKU // MATH MASTERY」 | アイコン・紹介動画の枠と字 |

画面写真 apps/sugoku/img/
- figure・input・kyokuisen・ranking.jpg：assets/sugoku-intro.mp4 の 3・7・11・15 秒から切り出した（427×834、x70 y598 から）。
- lecture.jpg・kyotsu.jpg：v2.6.0 をシミュレータ（iPhone 17e）で撮り、上の状態表示の帯（170px）を切って 427×834 にそろえた（2026-12-19）。撮影は開発用の起動キー（`QUIZLECTURE=read,kik01-7,1,bottom`、`QUIZKYOTSU=auto:iibc-001`）で画面を直接開いた。

ページの数字（講義115・共通テスト135冊・通し模試 第1〜7回・プランの価格と中身）は v2.6.0 のコードとデータで確かめた。

### 物理マスター（apps/butsuri/）

色はアプリのコード（PhysicsMaster、iPhone の新しい画面が使う `Brand`）で確かめた値（2026-12-19、配信中の v2.6.0）。
画面は化学マスターと同じ iOS の明るい灰色の地と白いカード。ブランドの色はアイコンと同じ赤。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #f2f2f7 | 画面の地（iOS の `systemGroupedBackground`） |
| `--surface` | #ffffff | カード `Brand.cardSurface`（`Views/Title/TitleBrand.swift`） |
| `--ink` / `--muted` | #1c1c1e / #636366 | アプリは iOS 標準の字の色。ページでは化学と同じ値（補足は地の上で 5.37:1） |
| `--accent-fill` | #d9251b | 主ボタンの塗り `Brand.fill`・見出しの強調 `Brand.accent`（白い字と 4.96:1） |
| `--accent-ink` | #9f1d15 | 濃い赤の字 `Brand.accentDeep` |
| `--accent-soft` | #fdecea | 薄い赤の地 `Brand.accentSoft` |
| `--accent` / `--accent-2` | #e84f2e | グラデーションの明るい端（`Brand.gradientColors` の3色め）。光の玉と線に使う |
| `--band-bg` | #960d17 → #d9261c → #e84f2e | 帯・スプラッシュの面 `Brand.surface`（左上から右下） |
| 見出しの強調 | #960d17 → #d9261c → #e84f2e | 同じグラデーション。共通の作りの accent-ink → accent-2 を上書き |
| `--pro` / `--pro-ink` / `--pro-soft` | #c77a12 / #9a5c0a / #fbecd0 | Pro の札 `MockTag("Pro", tone: .warn)` の字と地（`DailySetText.tone(.review)`）。ページの字は白の上で読めるよう少し濃くした |
| `--scr` | #f3f2f7 | 画面写真の上端の色 |
| 字 | システムの字（-apple-system・ヒラギノ角ゴ） | 画面は SF 標準 |
| 角の丸み | カード 16px・ボタン 13px | カードの角丸 16（`AnalysisView.swift` など）、主ボタン 13 |
| 見出しの大きさ | clamp(34px,4.6vw,60px) | 見出し「公式の向こうで、／何が起きている？」が1行8字あるため、化学（6字）より小さくした |

画面写真 apps/butsuri/img/
- lab.jpg：掲載用画像 assets/physics-screen.png の y84 から下（状態表示の帯を除く）600×1220 を 480×976 に縮小。
- lecture.jpg：assets/physics-ad.jpg の端末の画面 (87,302)–(513,1038) の 426×736。四隅の丸い欠けは、内側の色を外へ伸ばして埋めた。
- question.jpg・mock.jpg：v2.6.0 をシミュレータ（iPhone 17e）で撮り、上の状態表示の帯（120px）を切って 480×976 にそろえた（2026-12-19）。撮影は開発用の起動キー（問題は `PREVIEW_SCREEN=quiz PREVIEW_QUESTIONS=1014`、模試は `PREVIEW_ROUTE=mock PREVIEW_MOCK=solving PREVIEW_INK=1`）で画面を直接開いた。

ページの数字（全1,670問・171分野、実験室89本・アニメーション83本・立体19本、模試 全13回、Pro の中身と価格）は v2.6.0 のコードとデータで確かめた。2.7.0 は審査中で、通ると単元別演習が増える（ページは 2.6.0 に合わせた）。

### 生物マスター（apps/seibutsu/）

色はアプリのコード（BiologyMaster、iPhone の新しい画面が使う `BrandColor`、`Views/Theme.swift`）で確かめた値（2026-12-19、配信中の v2.3.0）。
画面は化学・物理と同じ iOS の明るい灰色の地と白いカード。ブランドの色は緑。Pro の札も紫ではなく同じ緑（`ProBadge` の地は `BrandColor.primary`）。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #f2f2f7 | 画面の地（iOS の `systemGroupedBackground`） |
| `--surface` | #ffffff | カード |
| `--ink` / `--muted` | #1c1c1e / #636366 | アプリは iOS 標準の字の色。ページでは化学と同じ値（補足は地の上で 5.37:1） |
| `--accent-fill` | #108555 | 主ボタンの塗り `BrandColor.primary`（AccentColor と同じ。白い字と 4.66:1） |
| `--accent-ink` | #0e6b45 | 緑の字 `BrandColor.tintText` |
| `--accent-soft` | #e8f5ee | 薄い緑の地 `BrandColor.tintFace` |
| `--accent` | #26a65d | 帯の右下の色 `BrandColor.bandEnd`。光の玉と線に使う |
| `--accent-2` | #00c0cd | 見出しの強調の終わりの色。アプリは iOS の teal（システムの色）で、値は以前の掲載用画像の画素 |
| `--band-bg` | #219e59 → #26a65d | タイトルの帯 `BrandColor.bandStart` → `bandEnd` |
| `--hero-bg` | #e8f5ee → #f2f2f7 | 薄い緑 `tintFace` から地へ |
| `--pro` / `--pro-ink` / `--pro-soft` | #108555 / #0e6b45 / #e8f5ee | Pro の札 `ProBadge`（`Views/Theme.swift`）と同じ緑 |
| `--scr` | #f3f2f7 | 画面写真の上端の色 |
| 字 | システムの字（-apple-system・ヒラギノ角ゴ） | 画面は SF 標準 |
| 角の丸み | カード 16px・小さいカード 14px・ボタン 14px | 画面の角丸 16・14（`Views/Title/*.swift`）、設定の主ボタン 14 |
| 見出しの大きさ | clamp(34px,4.6vw,60px) | 見出し「図で読み、／実験で確かめる。」が1行8字あるため、化学（6字）より小さくした |

画面写真 apps/seibutsu/img/
- 4枚とも v2.3.0 をシミュレータ（iPhone 17e）で撮り、上の状態表示の帯（120px）を切って 480×976 にそろえた（2026-12-19）。撮影用アプリ BiologyMasterCapture の画面操作の試験で画面を開いた（試験は作業ツリーにだけ置き、アプリのリポジトリには入れていない）。
- graph.jpg：共通テスト対策の問題「生存曲線比較法の検証」（問題 id 15413）。以前の掲載用画像は下にタブがある古い画面だったので撮り直した。
- dna3d.jpg：調べる → 3Dで見る → DNA の二重らせん。
- lab.jpg：バーチャル実験「カタラーゼのはたらき」で結果を選び、「教科書の結果と見くらべる」を押したところ。
- mock.jpg：生物基礎 共通テスト模試 第1回の結果（成績は撮影用の見本の記録）。

ページの数字（2,554問・図のつく問題290問・単元別演習67冊・バーチャル実験室14本・3D 10本・アニメーション45本、模試 第1〜6回、無料と Pro の中身）は v2.3.0 のコードとデータ（`Data/questions.json` ほか）で確かめた。

### 古文蔵（apps/kobunzo/）

色はアプリのコード（kobun-zo、Expo / React Native の `App.tsx`・`src/AdRemovalSection.tsx`・`src/GrammarScreens.tsx` の色の値）で確かめた値（2026-12-19、配信中の 1.0.2 = commit 53bcc08）。
画面は生成りの紙の地に墨の字、問題の傍線は朱、古典文法の注の線は金茶。広告非表示を買うボタンは墨。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #f6f2e8 | 画面の地（`safe`・問題の欄） |
| `--bg-2` | #efe9db | メニューを押したときの地 |
| `--surface` | #fffdf7 | メニュー・一覧・選択肢のカード、問題の本文の紙 |
| `--ink` | #211d18 | タイトル・メニュー・問題文の字 |
| `--muted` | #6b655a | 補足の字。アプリの #8a8271 は地の上で 3.41:1 と薄いので、ページは濃くした（地の上で 5.17:1） |
| `--line` | #e3dbc8 | カードの縁・広告の欄の上の線 |
| `--accent` / `--accent-ink` / `--accent-fill` | #b44736 | 問題の傍線の朱 `QUIZ_UNDERLINE_COLOR`（地の上で 4.82:1、白い字と 5.39:1） |
| `--accent-soft` | #f3e2da | 薄い朱の地（ページで足した値） |
| `--accent-2` | #9b7950 | 古典文法の注の線の金茶（`GrammarScreens.tsx`・`GrammarVertical.tsx`） |
| `--pro` / `--pro-ink` / `--pro-soft` | #1c1917 / #1c1917 / #ece5d5 | 広告非表示の札。購入ボタンの墨と、古典文法の注の地 #ece5d5 |
| `--hero-bg` | #efe7d4 → #f6f2e8 | 選んだ選択肢の地 #efe7d4 から地へ |
| `--band-bg` | #3a3128 → #1c1917 | 墨の帯（掲載用画像の焦げ茶の地に寄せた） |
| `--phone` | #15120d | 掲載用画像の端末の枠の色 |
| `--scr` | #f6f2e8 | 画面写真の上端の色 |
| 字 | 見出しは明朝（ヒラギノ明朝・游明朝・Noto Serif JP）600、本文はシステムの字 | アプリのタイトル・メニュー・本文・問題文が明朝（太さの指定は無い） |
| 角の丸み | カード 14px・小さいカード 12px・ボタン 10px・札 12px | メニュー 14、一覧と設定のカード 12、選択肢 10 |
| 飾り | 見出しの上の短い朱の線 | 掲載用画像の見出しの上の線（アプリのタイトルの下の線は #b9ac8e の細い線） |
| 見出しの大きさ | clamp(36px,5vw,66px) | 見出し「古文を、／縦書きで読む。」が1行7字あるため、化学（6字）より小さくした |

画面写真 apps/kobunzo/img/
- question.jpg・grammar.jpg・works.jpg：ストアの元画像（AppPromoMotion/deliverables/kobun-zo/store-screenshots/raw_se2/ の K11・K7・K1。2026-11-14 にユーザーが承認した SE2 の撮影で、アプリの中身は 1.0.2 と同じ）の上の状態表示の帯（40px）を切り、480×828 にした（2026-12-19）。
  - question.jpg：問題演習『方丈記』「ゆく河の流れ」の問一。以前の写真は掲載用画像から切り出したもので、上が欠けていたので差し替えた。
  - grammar.jpg：古典文法の講義「活用の基礎」。
  - works.jpg：読書『方丈記』「ゆく河の流れ」（ルビつきの縦書き）。
- reading.jpg：朗読『おくのほそ道』冒頭。掲載用画像 kobunzo-ad.jpg から切り出したもの（ストアの元画像 K2 と同じ画面）をそのまま使う。

ページの数字（9作品、定期テスト対策11教材・共通テスト対策2教材の計104問、古典文法の講義12回・確認問題72問、朗読8作品26章、全章を縦書きで読めるのは6作品）は 1.0.2 のデータ（`assets/corpus`・`assets/quiz/index.json`・`assets/grammar/index.json`・`src/passages.ts`）で確かめた。広告非表示 300円はストアの文（`store/metadata-ja.md`）による。

### 英語マスター（apps/eigo/）

色はアプリのコード（EnglishMaster の `Theme/AppTheme.swift` と `Theme/Assets.xcassets` の色の決まり、明るい表示）で確かめた値（2026-12-19、配信中の 1.4.0 = ビルド11）。
v1.3.0 から「紙の参考書のような落ち着いた見た目」。生成りの紙（Paper）に墨の字（Ink）、朱（SheetRed）の帯。見出しは明朝（`HiraMinProN-W6`）。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #faf8f3 | 紙の地 `Paper` |
| `--bg-2` | #f1eee6 | 一段沈んだ地 `Mute` |
| `--surface` | #ffffff | カード `Card` |
| `--ink` / `--muted` | #1b1e24 / #4a4f58 | 字 `Ink`／補足の字 `SecondaryInk`（地の上で 7.76:1） |
| `--line` | #ddd9cf | 区切りの線 `Line` |
| `--accent` / `--accent-fill` | #ce362f | 朱 `SheetRed`（「覚える」の帯・主ボタン。白い字と 5.01:1） |
| `--accent-ink` | #9b241e | 朱の字 `VeilInk`（地の上で 7.42:1） |
| `--accent-soft` | #f8e3df | 薄い朱の地 `Veil` |
| `--accent-2` | #1b1e24 | 光の玉の二番めの色（墨） |
| `--pro` / `--pro-ink` / `--pro-soft` | #1b1e24 / #1b1e24 / #f1eee6 | 有料版の札。アプリに有料版だけの色は無いので、墨と `Mute` |
| `--scr` | #fbfaf5 | 画面写真の上の帯の地 |
| `--band-bg` | #1b1e24 → #262a33 | 入手の帯（「演習」の墨の帯） |
| 字 | 見出しは明朝（ヒラギノ明朝・游明朝）、本文はシステムの字 | アプリのロゴ・見出しが `HiraMinProN-W6` |
| 角の丸み | カード 14px・小さいカード 12px・ボタン 4px・札 10px | アプリは画面のカード 12〜14、札 10。タイトル画面のボタンは角の無い平行四辺形なので、ページのボタンは角を小さくした |
| 飾り | 朱の帯に白い字と墨の影（見出しの強調）、ボタンの墨の影、「[ VOCAB 5,047 ] [ IDIOM 390 ]」 | タイトル画面のロゴ・帯・上端の角括弧の札 |

画面写真 apps/eigo/img/
- home.jpg・words.jpg・grammar.jpg・listening.jpg・review.jpg：1.4.0 をシミュレータ（iPhone 17e）で撮り、上の状態表示の帯（120px）を切って 480×976 にそろえた（2026-12-19）。撮影はアプリの撮影用の画面操作の試験（`EnglishMasterScreenshots`、`WholeAppCaptureTests`）を作業ツリーで流した。文法と復習の2枚は、その作業ツリーだけに足した試験で撮った（アプリのリポジトリには入れていない）。
  - home.jpg：タイトル画面（VOCAB 5,047・IDIOM 390）。以前の写真は 4,447語・300件の古い画面だったので撮り直した。
  - words.jpg：単語カード（英検準2級「IT」）。
  - words-back.jpg：同じカードの「意味」をめくった画面。機能03で words.jpg と重ね、左右になぞって比べる（試作、2026-12-20）。
  - grammar.jpg：文法講義「文の骨格と修飾語」の要点のページ。
  - listening.jpg：リスニングの通し模試 第1回（再生中）。
  - review.jpg：復習の画面（数は撮影用の見本の記録）。
- mock.jpg：リーディングの通し模試の画面。掲載用画像 assets/english-screen.png（600×1298）の y62〜1250 を切り出し 470×931 にしたもの（以前のまま）。

ページの数字（5,047語・イディオム390件・文法講義26単元と確認問題78問・中学の基礎27項目・設問別56題と大問別30題・通し模試 第1〜7回）と、無料と有料版の中身（各大問の1題目は広告を1回見ると解ける、通し模試 第1回は無料）は 1.4.0 のコードとデータで確かめた。有料版 500円は `StoreKit/Products.storekit` の値。
