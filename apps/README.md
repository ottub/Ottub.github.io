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

### 数極 中学（apps/sugoku-chugaku/）

色はアプリのコード（SugokuJunior 1.2.0、`ThemeTokens.swift` の cyber の値）で確かめた（2026-12-20）。高校版の数極（apps/sugoku/）と同じ「夜の紺の地にミントの線と四隅の鉤」なので、作りと仕掛けは数極のページに合わせた。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #080d1f | `bg` |
| `--bg-2` | #0c1834 | 掲載用画像の外側の地（ページで足した値） |
| `--surface` | #111933 | `cardBase` #16203f を地の上に重ねた見え方（画面の画素。カードは半透明） |
| `--line` | #2a3a66 | `stroke` |
| `--ink` / `--muted` | #f5f7ff / #8c9cc4 | `textPrimary` / `textMuted`（地の上で 7.1:1） |
| `--accent` / `--accent-ink` / `--accent-fill` | #33e0c4 | `accentBright` |
| `--on-accent` | #05241f | `onAccent` |
| `--accent-soft` | #11373a | 札やめくるカードの暗いミントの地（ページで足した値） |
| `--accent-2` | #33c9b0 | `accent` |
| `--pro` / `--pro-ink` / `--pro-soft` | #f2c740 / #f2c740 / #2a2412 | `premiumGold`（札の地はページで足した値） |
| `--scr` | #080d1f | 画面写真の上端の色 |
| 字 | システムの字 | 画面は SF（大きなボタンは丸ゴシック体） |
| 角の丸み | カード 16px・ボタン 14px | 画面のカードの角 |
| 飾り | 四隅の鉤の枠・「SUGOKU // JUNIOR」・名前の横の「中学」の札・見出しの下の短いミントの線 | 掲載用画像の四隅の鉤と見出しの下の線、アイコンの「中学生」の札、projects.js の en |

画面写真 apps/sugoku-chugaku/img/ は5枚（480×833）。
- units.jpg・histogram.jpg：掲載用画像 assets/junior-screen.png・junior-ad.jpg の端末の枠の内側を切り出したもの
- review.jpg（ミス傾向）・ranking.jpg（極位戦のランキング）・nyushi.jpg（高校入試対策の地図）：1.2.0 を実機 SE2 で撮った画面（UI 試験 StoreAltSE2Tests の testJ5・testJ14 と NyushiPrepSE2Tests、見本のデータ）。上の状態表示を切った

仕掛け：上部の電話がゆっくり上下・裏の光が漂う、単元が流れる帯（学習プリント jhs-math-print のデータの23単元。押すと学年・分野とプリントの中身）、試してみる（画面の地に浮かぶ式5つのカード、アプリと同じ4択のヒストグラムの1問）、入手の帯でヒストグラムの棒が伸びて中央値の階級が塗られる。

ページの数字と中身は配信中の 1.2.0 のコードとストアの文で確かめた。極位戦は無料で1日1回（動画広告を最後まで見るたびに1回ふえ、1日3回まで）、プレミアムで1日3回。高校入試対策は 1.2.0 で加わり、すべて無料。プレミアム 300円は App Store Connect の値。プレミアムの飾りの名前は、アプリでは「桜スキン」（ストアの文は「桜テーマ」）。

### 情報マスター（apps/joho/）

色は Drive の改善案の資料（情報マスター iPhone・iPad 版の proposals.md、2026-11-28〜30）に書かれた「色の基準値（現行）」と、掲載用画像 assets/informatics-screen.png・informatics-ad.jpg、アイコン、紹介動画 assets/informatics-intro.mp4 の画素で確かめた値（2026-12-20）。**アプリのコード（InformaticsMaster）の色の決まりで確かめて直す。**
画面は化学・物理と同じ iOS の明るい灰色の地と白いカードに、情報の青のボタン。紹介動画は白い地に斜めの青と黒の帯、掲載用画像は方眼の地なので、はじめの画面にその二つを足した。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` | #f2f2f7 | 画面の地（資料の「地 #F2F2F7」、informatics-screen.png の地も同じ） |
| `--bg-2` | #ececf0 | 未挑戦の札の地（資料の「未挑戦 … 地 #ECECF0」） |
| `--surface` | #ffffff | カード（資料の「カード #FFFFFF」） |
| `--ink` / `--muted` | #1c1c1e / #5b5b66 | 本文の字・補助の字（資料。補助の字は地の上で 6.01:1、白の上で 6.70:1） |
| `--line` | #e1e4ec | 罫線（掲載用画像の札の地より少し灰色に。ページで決めた値） |
| `--accent-fill` / `--accent-ink` | #2457a8 | 主な色（資料の「主な色 #2457A8」、「答え合わせ」ボタンの画素も同じ。白い字と 6.99:1、地の上で 6.27:1） |
| `--accent` / `--accent-2` | #2d63b5 / #3a6fc4 | 上の帯のグラデーションの両端（資料）。はじめの画面の斜めの帯・光の玉・入手の帯 |
| `--accent-soft` | #e3ebf8 | 薄い青（掲載用画像の札 #e0edfe、問題画面の選んだ欄に近い。ページで決めた値。青い字と 5.83:1） |
| `--pro` / `--pro-ink` / `--pro-soft` | #1c1c1e / #1c1c1e / #ececf0 | 有料版の札（仮。アプリに有料版だけの色が無いので、本文の字と紹介動画の黒い帯に合わせた） |
| 正解・誤り | #1a7b43 / #b3261e | 「試してみる」の判定の字（資料の「正解」「誤り」。q-res の地 #f2f2f7 の上で 4.5:1 以上） |
| `--hero-bg` | #f8f9fd に 28px の方眼 | 掲載用画像 informatics-ad.jpg の地と方眼 |
| `--band-bg` | #2d63b5 → #3a6fc4 | 入手の帯（上の帯と同じグラデーション。紹介動画の最後の青い画面） |
| `--phone` | #111111 | 電話の枠と斜めの黒い帯（紹介動画） |
| `--scr` | #f7f7fb | 画面写真の上端の色 |
| 字 | システムの字（太さ 800） | 掲載用画像の見出しは太いゴシック |
| 角の丸み | カード 16px・ボタン 12px・札 14px | アプリのカードと下のボタン、掲載用画像の札 |
| 飾り | はじめの画面の斜めの青と黒の帯（PC幅だけ）・方眼、「CODE / DATA / UNITS / LECTURE」、機能の黒く太い番号と小さな英字（STEP BY STEP・DATA ANALYSIS・20 UNITS・LECTURES） | 紹介動画の4場面の見出しと帯、掲載用画像の方眼 |

画面写真 apps/joho/img/ は4枚（第1便の下書きのまま）。
- program.jpg・units.jpg・lecture.jpg：assets/informatics-intro.mp4 の 3.0・11.0・14.9 秒の場面。動画では電話が傾いているので、画面の四隅を割り出してまっすぐに直し（Image.transform QUAD）、上の時計の帯 5.5% と下 3% を切った（416×849）。少しぼやけている。
- data.jpg：掲載用画像 assets/informatics-screen.png の y60〜1250 を切り出して 470×932 に縮小。

60分模試（機能05）と成績（機能06）は写真が無いので、電話は「撮って入れる」の印にしてある。

仕掛け：上部の電話がゆっくり上下・裏の光が漂う、紹介動画の節、20単元が流れる帯（学習プリント joho-print のデータ。押すと章と中身）、試してみる（講義「情報の公開とSNS」の例で届く人を選ぶ、プログラム・トレーナーの問1のプログラムを1行ずつ実行して変数表を見る）、入手の帯でプログラムの印が1行めから3行めへ進む。

ページの数字と中身（20単元・模試6回・配点・無料と有料版の中身）は 1.3.0 のストアの説明文と更新記録による。有料版 500円は Drive の改善案の資料の前提（「4〜6回は有料版500円買い切り」）で、ASC で確かめる。

### カテキ（apps/kateki/）— 下書き（2026-12-20、Mac での確かめ前）

色は掲載用画像 assets/kateki-screen.png（= kateki-ad.jpg と同じ画面。v1.1.0 時点の生徒のカレンダー）とアイコン assets/kateki-icon.png の画素から取った値。アプリのコードの色の決まりで確かめて直す。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` / `--scr` | #f2f2f7 | 画面の地（掲載用画像で最も多い色。iOS の `systemGroupedBackground` と同じ値） |
| `--bg-2` | #e9ecf3 | 一段沈んだ地（ページで足した値。「試してみる」の実施・欠席・振替の切り替えの地） |
| `--surface` | #ffffff | 指導の予定のカード |
| `--ink` / `--muted` | #1c1c1e / #636366 | 本文の字と補足の字（画面の見出しは #000。補足は地の上で 5.37:1。画面の灰色の字 #969699 は 4.5:1 に届かないので使わない） |
| `--accent` | #3878de | 青の線・ボタンの字（カレンダーの「17:00」「予定を追加」の字。掲載用画像で最も多い青） |
| `--accent-fill` | #2e64ca | 主ボタンの塗り（選んだ日「30」の青のグラデーションの中ほど。白い字と 5.54:1） |
| `--accent-ink` | #2a5bc0 | 地の上の字・線（同じグラデーションの濃い側。地の上で 5.61:1、`--accent-soft` の上で 4.87:1） |
| `--accent-soft` | #dce3f4 | 月送りの丸いボタンの薄い青の地（「予定を追加」の地は #d1dcf2） |
| `--accent-2` | #4c96eb | 光の玉の二番めの色（アイコンの左上の明るい青） |
| `--pro` / `--pro-ink` / `--pro-soft` | #ff8d28 / #b45309 / #fff1e6 | 有料版の札（仮）。「テスト期間を登録」の橙 #ff8d28 を枠に、字と札は白い字と 5.02:1 の濃い橙。アプリの有料版の色が分かれば直す |
| `--band-bg` | #1d5ebd → #0c3372 | 入手の帯（掲載用画像の外側の青のグラデーションの上端と下端） |
| 字 | システムの字（-apple-system・ヒラギノ角ゴ） | 画面の字は SF とヒラギノ |
| 角の丸み | カード 16px・ボタン 999px（カプセル）・タイル 12px | 予定のカードと、「予定を追加」「テスト期間を登録」や下のタブのカプセルの形 |
| 見出しの大きさ | clamp(34px,4.8vw,62px) | 見出し「指導の予定も、／月謝の計算も。」が1行7字あるため、化学（6字）より小さくした |

画面写真 apps/kateki/img/calendar.jpg は assets/kateki-screen.png の電話の画面（x46 y290 から 508×974、上の時計の帯を除く）を 488×936 に縮めたもの。
流れる帯の点は `--accent-2`。入手の帯では、カレンダーの「30」に `--accent-fill` が入り、白いチェックが描かれる（アイコンのカレンダーとチェックの印）。
写真はこの1枚だけ（生徒のカレンダー、v1.1.0 時点）なので、はじめの画面の電話は1台にした（`.hero-stage.one`）。
先生の「やること」・指導の記録・おかね・保護者のホームの写真は、Mac で撮って足す。黄色い点線（`.todo`）は確かめる値。仕上げで印を外す。

### 国語マスター（apps/kokugo/）— 下書き（2026-12-20、Mac での確かめ前）

色は掲載用画像 assets/kokugo-screen.png（ホーム）・assets/kokugo-ad.jpg（常用漢字表の書き取り）とアイコン assets/kokugo-icon.png の画素から取った値。字は国語マスターの CONTEXT（Drive の KokugoMaster.CONTEXT.md、11/24）に書かれた設計「素紙」の字。アプリのコードの色の決まりで確かめて直す。

| 変数 | 値 | 出どころ |
|---|---|---|
| `--bg` / `--scr` | #eceef1 | 画面の地（ホームの画面で最も多い色。アイコンの地も同じ） |
| 方眼 `--grid` | 26px ごとに #dfe2e6 の線 | 掲載用画像とアイコンの方眼の線（線の色は #e5e7ea〜#dfe2e6） |
| `--bg-2` | #e4e6ea | 一段沈んだ地（入手の帯の地と同じ値） |
| `--surface` | #ffffff | メニューのカード・書き取りのマス |
| `--ink` / `--muted` | #1b1e24 / #5c6068 | 見出しの墨の黒（掲載用画像の縦書きの字）／補足の字（地の上で 5.43:1） |
| `--accent` | #c8342a | 朱の線・「解く」「白紙」の赤（掲載用画像。地の上で 4.54:1。アイコンの朱の線は #d23b1e） |
| `--accent-ink` | #b02a20 | 地の上の字・線（朱を少し濃くした値。地の上で 5.65:1、`--accent-soft` の上で 5.59:1） |
| `--accent-fill` / `--on-accent` | #1b1e24 / #ffffff | 主ボタン（「書けた」「① なぞる」の黒のカプセル） |
| `--accent-soft` | #f6e3e0 | 薄い朱（仮。アプリにこの色は見えない。ヘッダーの選んだ節・チェックの丸の地） |
| `--accent-2` | #9aa3b0 | 光の玉の二番めの色（仮。方眼の地に合う灰青） |
| `--pro` 系 | #1b1e24 / #1b1e24 / #f6f7f8 | 購入の欄の枠と札（墨の黒。仮） |
| `--band-bg` | 方眼 + #e4e6ea | 入手の帯（ホームの外側の地に合わせた方眼） |
| 見出しの字 | しっぽり明朝 B1 → ヒラギノ明朝 → 游明朝 | CONTEXT「しっぽり明朝 B1 SemiBold（見出し）」。サイトには字を入れていないので、端末の明朝で出る |
| 等幅の字 | IBM Plex Mono → SF Mono | CONTEXT「IBM Plex Mono」。「KYOTSU KOKUGO」の飾りの字 |
| 本文の字 | システムの字 | アプリの UI は BIZ UDPGothic（CONTEXT）。サイトでは入れていない |
| 角の丸み | カード 14px・ボタン 999px（カプセル）・タイル 10px | メニューのカードと「書けた」「消す」のカプセル |
| 飾り | 方眼の地・大きな薄い「解」・朱の縦線・「KYOTSU KOKUGO」 | 掲載用画像の背景の大きな字と朱の線、アイコンの方眼 |
| 見出しの大きさ | clamp(36px,5vw,66px) | 見出し「本番の紙面で、／解く。」が1行7字あるため、化学（6字）より小さくした（古文蔵と同じ） |
| 書き込みのペン | 墨 #1b1e24・朱 #c8342a | 「試してみる」の冊子のペン。`--ink` と `--accent` |

画面写真 apps/kokugo/img/home.jpg・kanji.jpg は、掲載用画像の画面の板（x0 y474 から 436×748）を切り出したもの。板の右の角の丸みに残った影は、隣の地の色で埋めた。
板は時計の帯のない画面で、縦横の比が 1.72 と、ほかのアプリの写真（約 1.9）より短い。書き取りの写真は上が白い見出しなので、その電話だけ `--scr:#ffffff` にした。
入手の帯では、見出しの「解く」の下に朱のペンの線が引かれる（冊子への書き込み）。上部の電話の裏の光は朱と墨。
ホームの写真は v1.0（下に「1.0 (1)」）の画面。設問別演習の冊子と入試頻出現代語の写真は、Mac で撮って足す。黄色い点線（`.todo`）は確かめる値。仕上げで印を外す。

### kairan（apps/kairan/）

2026-12-20 に作り直した。ほかのページの節の並び（はじめの画面・機能・試してみる・料金・入手の帯）に合わせず、見本として渡された sumica.app の作り込みの水準（写真と画面を大きく使う、余白、動き、字の扱い）を目標に、kairan のページの中だけで部品を組んだ（`k-` で始まる class。共通の app-page.css は変えていない。ヘッダー・フッター・`.rv` は共通のもの）。sumica.app の文・画像・ロゴは使っていない。

色と字はアプリのコード（kairan 1.1、`Views/Design/Typography.swift`・`Buttons.swift`・`Surfaces.swift`・`Engine/DoodleTools.swift`）で確かめた。

| 変数・部品 | 値 | 出どころ |
|---|---|---|
| `--bg` | #ece3da | `Design.background` |
| にじみの地 | #dcb1ae（右上）・#dcd3e6（左）・#c1d2cf（左下）・#f3e3c3（右下） | ストアの画面の背景の画素（桃・すみれ・ミント・クリームのにじみ） |
| 紙のざらつき | アプリの grain.png を乗算で30% | `GrainBackground` と同じ画像（img/grain.png） |
| `--surface` / `--bg-2` | #fbf8f3 / #f6f0e9 | `Design.paper` / 紙の一段沈んだ色 |
| `--ink` / `--muted` | #4a3d38 / #5a4943 | `Design.ink` / `Design.muted` |
| `--line` | #cdbeb3 | `Design.line` |
| `--accent-fill` / `--on-accent` | #6a4e48 / #fbf3ee | 主ボタン（`Design.brown` の地に #FBF3EE の字） |
| `--accent` | #b9756e | ロゴのハートと矢印（`SplashView` の線） |
| 影 | #5a3e34 の 13〜14% | 紙と付箋の影（`OdaiPaper`・`HomeParts`） |
| 選んだ札 | #e4ccc6 の地 | 押した札（`Buttons.swift`） |
| 蛍光ペンの線 | #f6d6dc・#f3e3c3・#e4d5f0・#d8e8d2・#d3ddf0 | 落書きの24色のミルク系（`DoodleTools.colors`） |
| 試してみるの24色 | 4つの組（定番・ミルキーパステル・韓国カフェ・推し色ミュート）の名前と値 | `DoodleTools.colors` そのまま |
| 字 | 見出し Kiwi Maru Medium、本文 Zen Maru Gothic Medium・Bold、英字の手書き Caveat Medium | `Typography.swift`（`Design.kiwi`・`zen`・`zenBold`・`caveat`） |
| 文字入れの14書体 | Kiwi Maru ほか13書体 | アプリの `Resources/Fonts`（すべて SIL Open Font License） |
| ロゴ | 線で描いた「kairan」と矢印、ハート | アイコンと起動画面の字にならって SVG で描いたもの（線 #6A4E48、ハートと矢印 #B9756E。起動画面 `SplashView` の色） |

字は apps/kairan/fonts/ に、このページで使う字だけを hb-subset で切り出して置いた（本文と見出しはページの全文字、14書体は見本の「かわいすぎ」の5字）。許諾の文は fonts/OFL.txt にまとめた。字を足したら切り出し直す。

画面と絵 apps/kairan/img/：
- turn・home・album・pen・board・done・react・omekashi・invite（480×854）：ストアの画面写真（kairan 1.1 を実機 SE2 で撮ったもの。写真はアプリの見本の写真で、生成 AI で作った写真。実在の人物は写っていない）
- before・after（504×712）：見本のトーストの写真と、同じ写真に落書きした画面から写真の部分を切り出して位置を合わせたもの
- e-ringo・e-gorira・e-rappa・e-rousoku（300×300）：絵しりとりの答え合わせの画面（見本のデータ）の4枚の絵
- try-soda.jpg（600×800）：アプリの見本の写真（DebugFixtures の photo-soda）
- st/（38個）：スタンプ。スタンプの画面（きほん・手帳・デコ・ギャル）から1つずつ地を抜いて切り出したもの

仕掛け：ロゴを線でなぞって描く、見出しに蛍光ペンの線が引かれる、電話とスタンプがゆっくり浮く、「無料・広告なし・課金なし」の丸い札が回る、画面のことばとスタンプが流れる帯、落書きの前と後をつまみで比べる、ペン5種の線の見本、文字入れの14書体、試してみる（見本の写真にペン5種と消しゴム・24色・スタンプ10個で描き、ひとつ戻す・線をすべて消す・描いた順に再生）、絵しりとりの答え合わせ（ことばを1枚ずつめくって ○ と × を付ける）。動きを減らす設定では、ロゴと線ははじめから描いたまま、帯は止めて横に送れるようにし、再生と答え合わせは一度に出す。

ページの数と中身は kairan 1.1 のコードとストアの文で確かめた：グループは16人まで（おすすめ8人）、持ち時間は1時間か3時間、つつくは1時間の番で15分・3時間の番で30分たつと送れる、ペン5種と消しゴム、24色、スタンプ52個（6つの棚）、文字入れ14書体、反応のひとことは15文字まで、絵しりとりの答えはひらがな12字まで、きょうのお題は30（5の倍数の日は絵しりとり）、招待は24時間、就寝時間は10時間まで、写真は端末で暗号化、完成から7日で消す（その回を作った人がグループを開いたとき。プライバシーポリシーの書き方に合わせた）、通知に写真と名前を出さない、通報した1枚は暗号化せずに届く。ストアの文は「ペンは6種類」と書いているが、アプリのペンは5種で、消しゴムを数えると6つ。
