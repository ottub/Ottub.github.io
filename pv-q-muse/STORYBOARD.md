# 「Q」詳細絵コンテ（全20ショット / Muse Video 2 制作正本）

- **総尺**: `218.41秒`（`00:00.00` 〜 `03:38.41`）
- **総ショット数**: `20ショット`（生成尺合計 `227秒`、各ショット `5〜19秒` → Muse Video 2 の 4〜30秒制約に完全適合、かつ拍合わせトリム代 `0.3〜0.9秒` を確保）
- **解像度 / FPS / 比率**: `1280x720` / `24fps` / `16:9`
- **共通ルール**:
  - 全プロンプトで `ref_01_aoi_character_sheet.jpg` を `@Image1` として参照し、主人公アオイの造形（濃紺ボブ、左前髪の光るシアン中空くさび型ヘアピン、前開き濃紺ジップパーカー、白シャツ、コバルトブルーのリボン、ダークプリーツスカート）を全編ロックする。
  - **重要**: Muse Video 2 の生成映像には**文字・字幕・数式テキストを一切描画させない**（`"No text, no subtitles, no watermarks."`）。すべての歌詞・タイトル・HUD記号は後工程で指定の安全領域（Safe Zone）へ鮮明に合成する。
  - 各ショットに対応する原典音声スライス（`audio_slices/S01.mp3`〜`S20.mp3`）を `reference_audios`（`@Audio1`）に渡してリズム同調を促し、最終書き出し時は生成クリップの音声を破棄して原典マスター音声に差し替える。

---

## Act I：Midnight Doubt — 真夜中の問い（`00:00.00 – 00:50.90`）

### S01｜Intro Pt.1：起動とカウントダウン（`3, 2, 1, SOLVE!`）
- **タイムコード**: `00:00.00 – 00:11.60`（採用尺 `11.60s` / 生成尺 `12s`）
- **音楽・歌詞**: `00:00.4` シンセ単音 → `00:01.6` バンド炸裂 → `00:09.0–00:11.6` **「3, 2, 1... Solve!」**
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面中央やや上〜中央に大きくカウントダウン `3` → `2` → `1` → `SOLVE!`（コバルト×白のキネティック演出）
- **演出・カメラワーク**:
  - `[0–1.6s]` ほぼ真っ暗な深夜の机。一粒のシアン色の光がタブレット画面に灯り、方眼ノートと銀色のシャーペンを静かに照らし出す。
  - `[1.6–8.8s]` バンド爆発に合わせカメラが机上からグッと引きながら回り込む。アオイが画面を見つめ、シャープペンシルのノックをカチッと押す。雨粒の流れる窓の外にネオンの街明かり。
  - `[8.8–11.6s]` 掛け声に同期した高速カット展開：(`3`) シャーペンの芯が紙に触れる超アップ → (`2`) 瞳にシアン光が走るクローズアップ → (`1`) 画面の光が一気に膨張 → (`SOLVE!`) 眩いコバルト×シアンのフラッシュで次ショットへ直結！
- **Muse Video 2 Prompt**:
  > High-budget Japanese theatrical anime opening style, 2D cel animation with cinematic lighting, matching the exact character @Image1 and room atmosphere @Image2. [0-2s] Extreme dim midnight bedroom desk, a single electric-cyan light wakes on a sleek dark tablet screen, illuminating an open graph-paper notebook and silver mechanical pencil. [2-9s] Smooth energetic camera pullback and arc around the teenage girl @Image1 sitting at the desk in her dark navy open zip hoodie, white collared shirt with cobalt ribbon, dark navy bob hair, and glowing cyan wedge hairpin on her left bangs; rain streaks on the window overlooking blurred midnight Tokyo neon bokeh; she clicks her silver mechanical pencil with intense focus. [9-12s] Rapid rhythmic anime impact cuts syncing to a sharp countdown: extreme close-up of the pencil tip touching graph paper, flash cut to her dark indigo eyes snapping wide open with bright cyan reflections, ending in a kinetic cobalt-blue and emerald-cyan light burst transitioning to white. Crisp anime linework, rich shadows. No text, no letters, no subtitles, no watermarks.

---

### S02｜Intro Pt.2：メインリフ＆タイトル提示（`Q [No.01]`）
- **タイムコード**: `00:11.60 – 00:21.20`（採用尺 `9.60s` / 生成尺 `10s`）
- **音楽・歌詞**: 疾走メインリフ（インスト）／ オーバーレイタイトル **`[ No.01 / Q ]`**
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image3` (`ref_03_coordinate_sky.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面中央に大きく原典オマージュの `[ No.01 / Q ]` タイトルロゴ（`00:12.5–00:18.5`）
- **演出・カメラワーク**:
  - アニメOPのタイトルバックに相当する開放感ある疾走カット。
  - 雨夜の窓からカメラが一気に外へ飛び出し、コバルトブルーのネオンが滲む夜の東京上空をハイスピード滑空。
  - 街の光の筋がそのまま幾何学的なグリッドと放物線の光の帯へ変貌し、後半で座標空間の端に立つアオイのシルエット（髪とパーカーが風になびく）を遠景→中景で捉えて中央に広大な空の余白を残す。
- **Muse Video 2 Prompt**:
  > High-budget Japanese theatrical anime opening title sequence, sweeping kinetic 2D animation matching the style of @Image3 and @Image2. The camera bursts outward from a rain-streaked midnight apartment window and soars rapidly over a glowing cobalt-blue and emerald-cyan midnight Tokyo cityscape. City light trails morph seamlessly into glowing translucent geometric grids, concentric light rings, and sweeping parabolic light ribbons arcing across a deep navy sky. In the final 4 seconds, the camera sweeps upward to frame the teenage girl @Image1 standing heroically on the right third of a luminous blue horizon ridge, her dark navy bob hair and open hoodie whipping dramatically in the night wind, cyan hairpin gleaming, leaving clean open deep-cobalt sky across the center of the frame. Pure Makoto Shinkai and CloverWorks anime OP visual energy. No text, no symbols, no subtitles, no watermarks.

---

### S03｜1A Pt.1：真夜中のディスプレイと数列
- **タイムコード**: `00:21.20 – 00:30.70`（採用尺 `9.50s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `00:21.2–00:24.5`: `真夜中のディスプレイ` / `ネオンに滲む数列`
  - `00:24.5–00:30.7`: `解けない問いほど 心が騒ぐんだ`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 左上の暗い窓ガラス空間（縦組み／横組みシャープ配置）
- **演出・カメラワーク**:
  - `@Image2` を起点とした繊細な日常芝居。画面右側のアオイが、コバルト〜シアンに光るタブレットを見つめながらシャーペンでノートを小刻みに叩く。
  - カメラはゆっくりドリーインし、窓ガラスに滲む青いネオン光のボケと、アオイの瞳に映る小さな光の粒を交互に捉える。眉間にわずかな皺を寄せながらも、口元がほんの少し挑戦的に引き締まる。
- **Muse Video 2 Prompt**:
  > High-budget Japanese theatrical anime scene starting directly from the composition and lighting of @Image2, featuring the exact teenage girl @Image1. Seated at her midnight wooden study desk on the right third of the frame, she leans toward the glowing dark-navy and emerald-cyan tablet screen, gently tapping her silver mechanical pencil against an open graph-paper notebook in thought. Raindrops slide slowly down the left windowpane, refracting soft cobalt-blue and neon bokeh from the midnight city outside. The camera performs a slow, intimate cinematic dolly-in toward her face; blue monitor light plays across her cheek and glowing cyan hairpin. Her serious expression subtly shifts into an intrigued, defiant spark of excitement in her eyes as she leans closer to tackle a tough problem. Clean dark negative space on the upper left. No text, no legible words on screen or paper, no subtitles.

---

### S04｜1A Pt.2：消しゴムの欠片と咲き直す桜（重要伏線）
- **タイムコード**: `00:30.70 – 00:40.70`（採用尺 `10.00s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `00:30.7–00:35.4`: `消しゴムの欠片に` / `散らばる昨日の悔しさ`
  - `00:35.4–00:40.7`: `何度でも咲き直す 桜みたいに`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面下部または左上（花びらの動きと重ならない位置）
- **演出・カメラワーク**:
  - `[0–5s]` 手元のクローズアップ。白いプラスチック消しゴムがノートの上を強く何度も往復し、白い消しゴムの欠片が机一面に散らばる。アオイの唇を噛む悔しそうな横顔。
  - `[5–10s]` 視覚的マジック（ラスサビへの伏線）：散らばった白い消しカスがふわりと無重力のように宙へ舞い上がり、青い光を受けて**淡い桜の花びら**へと美しく変容！室内を優しく舞い上がる花びらの中、アオイが前を向き直し再びペンを構える。
- **Muse Video 2 Prompt**:
  > Poetic Japanese theatrical anime sequence matching @Image1 and @Image2. [0-5s] Close-up on the wooden desk as @Image1's hand firmly rubs a white plastic eraser across a graph-paper notebook, scattering crisp white eraser shavings across the page and dark desk surface; cut briefly to her frustrated, determined side profile biting her lip slightly in cool cobalt light. [5-10s] Magical lyrical transition: gentle slow-motion as the scattered white eraser shavings softly lift off the desk into the midnight air, glowing faintly and seamlessly transforming into delicate luminous pale-pink cherry blossom (sakura) petals swirling gracefully around the dim blue bedroom. The camera glides smoothly up to @Image1's face as she watches a glowing sakura petal drift past her eyes, her expression steadying into quiet resilience. Rich Shinkai-style atmospheric particles. No text, no subtitles, no watermarks.

---

### S05｜1B：未知数の `x` とリミットの壁突破
- **タイムコード**: `00:40.70 – 00:50.90`（採用尺 `10.20s` / 生成尺 `11s`）
- **音楽・歌詞**:
  - `00:40.7–00:45.9`: `未知数のxが 挑むように光る`
  - `00:45.9–00:50.9`: `リミットの壁なら 極限まで飛ばして`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`), `@Image3` (`ref_03_coordinate_sky.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面中央左→全画面へ加速するエネルギー演出
- **演出・カメラワーク**:
  - `[0–5s]` アオイの瞳の超クローズアップ。暗い瞳孔の奥に、まばゆいエメラルドシアンの火花（未知数 `x` の象徴）が鋭く弾ける。
  - `[5–11s]` スネアロールの高揚に合わせ、アオイが椅子を蹴るように立ち上がる！瞬間、部屋の壁と天井が青いデジタルワイヤーフレームにひび割れ、無数の光の破片となって後方へ吹き飛び、背後に巨大な座標空間（`@Image3` の世界）が一気に開く！カメラは彼女を正面から捉え高速ズームバック。
- **Muse Video 2 Prompt**:
  > High-tension Japanese anime pre-chorus buildup transitioning from @Image2 into @Image3, featuring @Image1. [0-5s] Extreme close-up of @Image1's dark indigo eyes; a sharp, provocative spark of electric emerald-cyan light ignites and reflects vividly inside her pupils. [5-11s] Camera whips back rapidly as @Image1 stands up suddenly from her desk chair with fierce determination, gripping her silver mechanical pencil; the dim bedroom walls and ceiling crack into glowing cobalt-blue geometric wireframes and shatter outward into flying shards of light, dissolving reality into an expansive glowing midnight coordinate space like @Image3. Wind surges through her dark bob hair and open navy hoodie as energy accelerates toward an explosive climax. Dynamic anime sakuga camera motion. No text, no letters, no subtitles, no watermarks.

---

## Act II：Coordinate Surge — 座標空間の解放（`00:50.90 – 01:15.40`）

### S06｜1サビ Pt.1：`Solve it now!` と迷いの因数分解
- **タイムコード**: `00:50.90 – 01:01.00`（採用尺 `10.10s` / 生成尺 `11s`）
- **音楽・歌詞**:
  - `00:50.9–00:55.4`: `Solve it now!` / `答えはこの手の中`
  - `00:55.4–01:01.0`: `迷いも恐れも 因数分解して`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image3` (`ref_03_coordinate_sky.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面上部・右上の広いコバルト空間（`Solve it now!` を大胆に）
- **演出・カメラワーク**:
  - **1サビ炸裂！** `@Image3` の無限座標グリッド空間へアオイが大きく跳躍し、そのまま疾走を開始！
  - 行く手を塞ぐ重く暗い黒曜石の巨大立方体群（迷い・恐れの象徴）に対し、アオイがシャーペンを振り抜くと、黒いブロックが鋭いシアンの切断面でパキッと幾何学的に**因数分解されるように整然と分割**され、まばゆい青い結晶片となって周囲へ弾け飛ぶ！
- **Muse Video 2 Prompt**:
  > Explosive Japanese theatrical anime opening chorus sakuga, directly matching @Image3 and character @Image1. Wide low-angle dynamic tracking shot as @Image1 leaps boldly onto an infinite glowing midnight-navy coordinate grid floor beneath a vast cobalt-blue sky, sprinting forward at exhilarating speed with her dark navy hoodie flying open and cyan hairpin glowing. Massive dark obsidian monolith cubes rise ahead to block her path; she swings her silver mechanical pencil through the air, unleashing razor-sharp emerald-cyan light slices that cleanly split and factor the dark cubes apart into glowing symmetrical cobalt and crystal-white geometric shards swirling gracefully past the camera. High-velocity anime motion, crisp cel shading, dramatic bloom. Upper sky kept clean and unobstructed. No text, no subtitles, no watermarks.

---

### S07｜1サビ Pt.2：`Break through the night` / 私の `Q.E.D.`
- **タイムコード**: `01:01.00 – 01:10.50`（採用尺 `9.50s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:01.0–01:06.2`: `Break through the night,` / `極みの向こう側へ`
  - `01:06.2–01:10.5`: `証明してみせる 私のQ.E.D.`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image3` (`ref_03_coordinate_sky.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面左中央→最終2秒で右側に大きく `Q.E.D.`
- **演出・カメラワーク**:
  - カメラが360度ダイナミックに回り込む劇場版アニメOPの決めカット。
  - 光る放物線レールの上を滑るように駆けたアオイが、夜空へ向かってシャープペンシルで大きな光の弧を描き、空を斜めに切り裂く。着地と同時に振り返り、カメラを真っ直ぐ見据える凛々しいキメ顔（背後に巨大な同心円の光輪が広がる）。
- **Muse Video 2 Prompt**:
  > High-octane Japanese anime opening climax shot matching @Image3 and @Image1. Sweeping 360-degree orbiting camera follows @Image1 gliding and leaping across luminous cobalt-blue parabolic light arcs high in the midnight coordinate sky. She sweeps her silver mechanical pencil in a wide heroic arc, leaving a blazing emerald-cyan ribbon of light slashing across the dark sky. In the final 3 seconds, she lands gracefully on a glowing geometric plane and looks directly toward the camera with fierce, confident eyes as luminous concentric blue light rings expand cleanly behind her silhouette. Crisp CloverWorks-style sakuga animation, vivid cobalt and cyan rim lighting. No text, no letters, no subtitles, no watermarks.

---

### S08｜間奏1：ギターターンアラウンド（場面転換）
- **タイムコード**: `01:10.50 – 01:15.40`（採用尺 `4.90s` / 生成尺 `5s`）
- **音楽・歌詞**: インスト（4小節のキレのあるギターリフ）
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: なし（純粋な視覚転換。微細なHUD走査線のみ可）
- **演出・カメラワーク**:
  - 4.9秒のタイトな転換カット。座標空間の光が一気に縦方向へ引き伸ばされ、激しい青いデジタルの雨（グラフの波線）となって降り注ぐ。アオイの足元が深い暗い水面へと沈み込み、2A「レーティングの波」へシームレスに繋ぐ。
- **Muse Video 2 Prompt**:
  > Fast, stylish Japanese anime transitional sequence lasting 5 seconds, featuring @Image1. The bright cobalt coordinate sky suddenly streaks vertically into cascading sheets of glowing blue digital rain and rising luminous graph waveforms. The camera plunges downward in a rapid whip-pan as the floor beneath @Image1 turns into a deep dark indigo sea of undulating light-waves, pulling her silhouette downward into moody twilight tension. Sleek high-contrast anime motion graphics feel blended with 2D character animation. No text, no numbers, no subtitles, no watermarks.

---

## Act III：The Auxiliary Meteor — レーティングの波と一本の補助線（`01:15.40 – 01:44.50`）

### S09｜2A Pt.1：レーティングの波と間違えた数の強さ
- **タイムコード**: `01:15.40 – 01:25.10`（採用尺 `9.70s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:15.4–01:19.5`: `レーティングの波に 沈みそうな夜だって`
  - `01:19.5–01:25.1`: `間違えた数だけ 強くなれるはずさ`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面上部中央〜左上（暗い深海インディゴ空間）
- **演出・カメラワーク**:
  - 数極のランキング戦「極位戦」を詩的に視覚化。暗く深い藍色の空間で、上下に激しくうねる青い発光グラフ線（波）がアオイの周囲を飲み込もうとする。
  - 前半は少し俯いて膝をつきそうになるアオイだが、後半「間違えた数だけ〜」で顔をグッと上げ、青い波しぶき（光の粒子）を押し返すように一歩前へ踏み出す。目元には迷いのない強さ。
- **Muse Video 2 Prompt**:
  > Atmospheric emotional Japanese theatrical anime scene featuring @Image1 in a surreal deep-indigo void (#060B1A). [0-5s] Tall, surging waves made of glowing cobalt-blue waveform lines and translucent geometric ripples swell and crash around @Image1, threatening to submerge her; she shields her face slightly, momentarily overwhelmed by the pressure of the dark blue tide. [5-10s] She plants her feet firmly, lifts her chin with fierce grit (matching the determined expression in @Image1), and steps boldly forward against the surging light-waves; glowing blue droplets scatter upward like sparks around her navy hoodie as her eyes lock onto a faint beam of cyan light ahead. Moody anime cinematography, dramatic rim lighting. No text, no numbers, no subtitles, no watermarks.

---

### S10｜2A Pt.2：一本の補助線が闇を切り裂く流星になる（本作最大の象徴カット）
- **タイムコード**: `01:25.10 – 01:34.60`（採用尺 `9.50s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:25.1–01:29.4`: `ノートの余白に 引いた一本の補助線が`
  - `01:29.4–01:34.6`: `闇を切り裂く流星になる`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image4` (`ref_04_auxiliary_meteor.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面左上＆右下（対角線を貫く流星の軌跡を挟むレイアウト）
- **演出・カメラワーク**:
  - **本PVで最も記憶に残るアイコニック・シーン！** `@Image4` をそのまま動かす。
  - `[0–4.5s]` 暗がりの中で開かれた方眼ノートの余白。アオイの右手が銀色のシャーペンで迷いなくスッと**1本の鋭い対角線（補助線）**を引く超クローズアップ。
  - `[4.5–9.5s]` 引き終えた瞬間、黒鉛の線がエメラルドシアンと純白の閃光に発火！そのまま紙面を突き破って画面対角線を斜め右上へ疾走する**巨大な一筋の流星**へと変貌し、暗闇の天井を真っ二つに切り裂いて満天の夜空を露出させる！左端のアオイの横顔が閃光に照らされ、瞳が大きく見開かれる（閃きの瞬間）。
- **Muse Video 2 Prompt**:
  > Iconic Japanese theatrical anime impact sequence matching @Image4 and @Image1. [0-4.5s] Extreme dynamic close-up in dark midnight lighting: @Image1's right hand firmly holds her silver mechanical pencil against an open graph-paper notebook and draws one single razor-sharp straight diagonal auxiliary line cleanly across the page. [4.5-10s] The instant the pencil completes the stroke, the drawn line ignites into a blinding electric-cyan (#34E5B8) and pure-white beam of light that erupts off the paper and tears diagonally upward across the entire widescreen frame—seamlessly transforming the dark room into a vast midnight indigo cosmos as the blazing beam slices through the darkness like a brilliant shooting star, scattering cobalt sparks and geometric stardust. On the left edge, @Image1's profile lights up vividly in cyan glow as her eyes widen in exhilarating realization. High-budget Makoto Shinkai / Ufotable light bloom. No text, no subtitles, no watermarks.

---

### S11｜2B：`Try again, one more time` — 鉛筆を握り直す
- **タイムコード**: `01:34.60 – 01:44.50`（採用尺 `9.90s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:34.6–01:39.0`: `偶然じゃ届かない 必然を掴むまで`
  - `01:39.0–01:44.5`: `Try again, one more time` / `鉛筆を握って`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image4` (`ref_04_auxiliary_meteor.jpg`), `@Image5` (`ref_05_ascending_curve.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面中央やや下にシャープな英字 `Try again, one more time` → 右側に `鉛筆を握って`
- **演出・カメラワーク**:
  - ドラムの加速に完全に同期する3段階のビルドアップ。
  - `[0–4.5s]` 強風に煽られた方眼ノートのページがパラパラと高速でめくれ、青い光の粉が舞う中、アオイが流星が切り拓いた夜空を見上げる。
  - `[4.5–8s]` 「Try again, one more time」のリズムに合わせ、右手が銀色のシャープペンシルをギュッと力強く握り込むインサートカット（指先に光が集中）。
  - `[8–10s]` 「鉛筆を握って」で一歩踏み込み、前方へ伸びる光る関数曲線（`@Image5`）の入口へ勢いよく飛び出す！
- **Muse Video 2 Prompt**:
  > High-energy Japanese anime pre-chorus buildup bridging @Image4 to @Image5, featuring @Image1. [0-4.5s] Rapid wind whips the pages of an open graph-paper notebook as cyan light dust swirls upward; @Image1 gazes upward with blazing resolve toward the meteor-lit midnight sky. [4.5-8s] Punchy rhythmic anime close-up of @Image1's hand gripping her silver mechanical pencil tightly as cobalt and emerald-cyan energy gathers along the shaft, cutting swiftly to her determined eyes narrowing with focus. [8-10s] She crouches and launches forward into a sprint onto the glowing start of a soaring luminous curved light-path arching upward into the night sky like @Image5. Crisp high-speed anime sakuga timing. No text, no subtitles, no watermarks.

---

## Act IV：Differentiation Ascent — 昨日の自分を微分して超える（`01:44.50 – 02:04.20`）

### S12｜2サビ Pt.1：運命は変数だ・昨日の私を微分して超えてく
- **タイムコード**: `01:44.50 – 01:54.30`（採用尺 `9.80s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:44.5–01:49.3`: `Solve it now!` / `運命は変数だ`
  - `01:49.3–01:54.3`: `昨日の私を 微分して超えてく`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image5` (`ref_05_ascending_curve.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面左上〜上部中央（夜空の抜け空間）
- **演出・カメラワーク**:
  - `@Image5` の世界をフルスロットルで駆け上がる！雲海と夜の街明かりのはるか上空を斜め右上へ伸びる、巨大な光の関数曲線の上をアオイが全力疾走。
  - 足が一歩地面を蹴るたびに、曲線の接点から真っ直ぐな**シアン×淡いゴールドの接線光線（微分の視覚表現！）**がシュッと夜空へ放たれる。
  - 背後に残った半透明のコバルト色の「昨日の自分の残像」を振り切って光の粒へと散らしながら、さらに急勾配へ加速する！
- **Muse Video 2 Prompt**:
  > Exhilarating Japanese theatrical anime opening chorus shot matching @Image5 and @Image1. Sweeping diagonal tracking camera races alongside @Image1 as she sprints rapidly upward along a massive glowing translucent curved light-bridge arching high above midnight clouds and distant sparkling city lights. With every energetic footstep, razor-sharp straight tangent beams of electric emerald-cyan (#34E5B8) and pale gold light flare outward from beneath her sneakers into the night sky. Behind her on the lower curve, a faint translucent cobalt-blue afterimage silhouette of her past self trails behind and dissolves into sparkling blue particles as she surges ahead with a fierce, joyful expression, her dark navy hoodie and hair streaming in the high-altitude wind. Clean starry midnight sky on the upper left. No text, no formulas, no subtitles, no watermarks.

---

### S13｜2サビ Pt.2：`Reach for the light` / 頂の景色と胸の定理
- **タイムコード**: `01:54.30 – 02:04.20`（採用尺 `9.90s` / 生成尺 `10s`）
- **音楽・歌詞**:
  - `01:54.3–01:59.4`: `Reach for the light,` / `頂の景色まで`
  - `01:59.4–02:04.2`: `この胸の定理は 誰にも消せない`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image5` (`ref_05_ascending_curve.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面右上〜下部（キャラの視線の先を邪魔しない配置）
- **演出・カメラワーク**:
  - `[0–5.5s]` 雲海を突き抜けてさらに上へ！カメラが大きくクレーンアップし、頂（いただき）に輝く白青の光の柱へアオイが力強く手を伸ばす。
  - `[5.5–10s]` 曲の終わりのブレイクに向けてスローモーションへ減速。アオイが左手を自分の胸（コバルトのリボン付近）にそっと当て、静かで揺るぎない眼差しを向ける。直後、すべての光がスーッと吸い込まれるように暗転し、Cメロの無音ブレイク（`02:04.0`）へ落ちる！
- **Muse Video 2 Prompt**:
  > Emotional soaring Japanese anime chorus finale matching @Image5 and @Image1. [0-5.5s] Sweeping crane-up shot as @Image1 bursts above a vast silver-lit sea of midnight clouds, reaching her hand skyward toward a brilliant pale blue-white beacon of light shining at the summit above. [5.5-10s] Motion eases smoothly into expressive slow-motion; close-up on @Image1 placing her hand gently and firmly over her chest near her cobalt ribbon, wind softening around her dark bob hair, eyes shimmering with unshakable conviction as the intense surround lights gradually dim into serene midnight stillness. Theatrical Makoto Shinkai atmosphere. No text, no subtitles, no watermarks.

---

## Act V：Mirror-Lake Case Split — 「解なし」の夜と場合分け（`02:04.20 – 02:25.80`）

### S14｜Cメロ Pt.1：鏡面湖の静寂と3つの分岐（場合分け）
- **タイムコード**: `02:04.20 – 02:15.50`（採用尺 `11.30s` / 生成尺 `12s`）
- **音楽・歌詞**:
  - `02:04.5–02:07.8`: `たとえ「解なし」の夜でも`
  - `02:07.8–02:10.3`: `No solution tonight`
  - `02:10.3–02:15.5`: `場合分けして 進めばいい`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image6` (`ref_06_case_split_lake.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 上半分に広がる壮大な星空スペース（静謐で繊細な明朝／細字ゴシック）
- **演出・カメラワーク**:
  - **静と動のコントラストを作る最重要エモーショナル・パート。** `@Image6` の世界へ転換。
  - `[0–6s]` 満天の星空を映す漆黒の鏡面湖。アオイがくるぶしまで水に浸かり、静かに立ち尽くす。前方には暗い行き止まりの影（解なしの夜）。水面にかすかな波紋が広がる。
  - `[6–12s]` 「場合分けして 進めばいい」に合わせ、アオイが一歩水面を踏み出す！その足元の光の波紋から、鏡面湖の上に**3本の異なる光る幾何学的な道（左のコバルト・中央のシアンホワイト・右の淡いバイオレット）**がスッと鮮やかに枝分かれして地平線へ伸びていく！
- **Muse Video 2 Prompt**:
  > Breathtaking, quiet, deeply emotional Japanese theatrical anime bridge scene matching @Image6 and @Image1. [0-6s] Wide cinematic shot from a gentle rear three-quarter angle: @Image1 stands silently ankle-deep on a vast, perfectly still obsidian mirror-lake reflecting a colossal deep-cobalt starry night sky and Milky Way. Ahead in the mist looms a dark shadowy dead-end barrier; gentle concentric ripples drift from her feet. [6-12s] @Image1 takes one quiet, resolute step forward; the dark shadow dissolves as a bright point of cyan light beneath her foot splits cleanly into three diverging luminous geometric pathways across the mirror water—cobalt blue on the left, brilliant cyan-white in the center, and pale violet-blue on the right—stretching far out toward the starry horizon. Vast unobstructed starry sky in the upper half. Makoto Shinkai film quality. No text, no subtitles, no watermarks.

---

### S15｜Cメロ Pt.2：無限大のその先で・まだ見ぬ私が待ってる
- **タイムコード**: `02:15.50 – 02:25.80`（採用尺 `10.30s` / 生成尺 `11s`）
- **音楽・歌詞**:
  - `02:15.5–02:20.3`: `無限大のその先で`（歌唱：`Infinityのその先で`）
  - `02:20.3–02:25.8`: `まだ見ぬ私が待ってる`（壮大なハイトーンロングトーン！）
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image6` (`ref_06_case_split_lake.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面上部中央（`x → ∞` の淡い幾何学装飾と連動）
- **演出・カメラワーク**:
  - `[0–5.5s]` カメラが中央のシアンホワイトの光の道に沿って滑らかに前方へ押し寄せる。はるか地平線の星明かりの中に、光に包まれた**未来の自分のシルエット**が振り返って微笑み、手を差し伸べているのが見える。
  - `[5.5–11s]` ボーカルの圧倒的なロングトーンと共に、アオイの瞳に強い光が灯り、鏡面湖の水しぶきを星屑のように蹴り上げて全力疾走へ転じる！カメラが急加速しながら前へ突き進み、ギターソロ爆発へ直結！
- **Muse Video 2 Prompt**:
  > Emotional crescendo Japanese theatrical anime shot continuing directly from @Image6 and featuring @Image1. [0-5.5s] The camera glides rapidly forward along the central glowing cyan-white pathway across the starry mirror-lake; far ahead on the luminous horizon stands a radiant, backlit silhouette of @Image1's future self bathed in pre-dawn starlight, turning slightly as if waiting. [5.5-11s] Cut to @Image1's face lifting with overwhelmed awe and burning determination; she breaks into an all-out sprint along the glowing water path, kicking up luminous starry water-spray droplets that sparkle in slow-to-fast ramping motion as the camera accelerates rapidly toward the bright horizon, surging with massive momentum into an explosive climax. No text, no subtitles, no watermarks.

---

## Act VI：Guitar Solo Climax — 限界を砕き、夜明けをこじ開ける30秒（`02:25.80 – 02:55.00`）

> **旧版との最大の差別化パート！** 旧版では薄暗い同心円と記号しかなかった約30秒の超絶ギターソロを、劇場版アニメOPのハイライトに匹敵する**15秒×2本（連続作画クライマックス）**で圧倒的なカタルシスに仕上げる。

### S16｜ギターソロ Pt.1：座標回廊の超高速疾走サガ（作画ピーク前半）
- **タイムコード**: `02:25.80 – 02:40.50`（採用尺 `14.70s` / 生成尺 `15s`）
- **音楽・歌詞**: 超絶リードギターソロ前半（インスト／画面隅に最小限の `x → ∞` HUD演出のみ可）
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image7` (`ref_07_guitar_solo_shatter.jpg`), `@Image3` (`ref_03_coordinate_sky.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 歌詞なし（映像美と疾走感を100%主役に）
- **演出・カメラワーク**:
  - ギターの速弾きと完全に同期するノンストップ・ワンカット風高速アクション！
  - 低角度トラッキングカメラが、次々と組み替わる光る幾何学ブリッジの上を全力で跳び移りながら走るアオイを追い続ける。
  - 空中で銀色のシャープペンシルを走らせるたび、コバルトとシアンの光の帯が巨大な幾何学の軌跡となって空を彩る。後半（`10–15s`）に向け、漆黒だった地平線が徐々に**深いバイオレットと黎明の茜色**に染まり始め、巨大なガラス状の「限界の壁」が前方に立ちはだかる！
- **Muse Video 2 Prompt**:
  > Pure high-budget Japanese anime sakuga action climax (15-second continuous-energy guitar solo montage), matching @Image7, @Image3, and character @Image1. Ultra-dynamic low-angle tracking camera whips and orbits around @Image1 as she sprints and parkour-leaps across rapidly shifting luminous cobalt-blue geometric light bridges suspended high in the sky. Her dark navy open hoodie and bob hair stream furiously in the wind; her cyan hairpin gleams brightly. With exhilarating athletic agility, she vaults over spinning translucent polyhedra and slashes wide ribbons of electric-cyan and cobalt light through the air with her silver mechanical pencil. Over the final 5 seconds, the deep midnight indigo sky ahead begins glowing dramatically with pre-dawn violet and warm crimson-gold light as a colossal translucent glass-like cobalt geometric barrier wall rises straight ahead in her path. Unrelenting CloverWorks / Wit Studio / Ufotable anime OP sakuga momentum. No text, no subtitles, no watermarks.

---

### S17｜ギターソロ Pt.2：限界障壁の粉砕 → 最初の朝日が世界を裂く
- **タイムコード**: `02:40.50 – 02:55.00`（採用尺 `14.50s` / 生成尺 `15s`）
- **音楽・歌詞**: ギターソロ後半〜ドラムフィル爆発（インスト／最終2秒に最小限 `∴` の幾何学閃光演出可）
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image7` (`ref_07_guitar_solo_shatter.jpg`), `@Image8` (`ref_08_dawn_rooftop_sakura.jpg`)
- **継続ヒント**: 任意で `previous_video: S16` の延長生成、または S16 ラストからの高速連続カットとして生成
- **歌詞・HUD配置（Safe Zone）**: 歌詞なし（ラスサビ炸裂に向けた視覚的溜めと解放）
- **演出・カメラワーク**:
  - `[0–5s]` ギターソロ最高音へ向け、アオイが大きく踏み切り空高く跳躍！カメラがダッチアングルで迫る。
  - `[5–10s]` **決定的なブレークスルー（`@Image7` の瞬間）！** アオイが巨大なガラス状のコバルト障壁を正面から突き破る！数百枚の三角形・六角形のクリスタル破片がスローモーションで手前へ飛び散り、その一欠片一欠片が背後から差し込む**最初の黄金色の朝日**を乱反射して虹色に輝く！
  - `[10–15s]` ドラムフィルの連打に合わせ、砕けた破片が一斉に**無数の淡い桜の花びらと朝日の光の粒子**へと変貌し、暗い夜空を一気に黄金と桜色の夜明けへ塗り替えて、ラスサビの屋上（`@Image8`）へ雪崩れ込む！
- **Muse Video 2 Prompt**:
  > Explosive theatrical Japanese anime sakuga climax matching @Image7 and transitioning toward the golden dawn palette of @Image8, featuring @Image1. [0-5s] Extreme Dutch-angle high-speed zoom as @Image1 leaps high through the air directly toward a massive glowing translucent cobalt geometric glass wall blocking the horizon. [5-10s] Impact frame into glorious anime slow-motion: @Image1 bursts straight through the center of the barrier, shattering it into hundreds of sparkling triangular and hexagonal glass crystal shards flying dynamically across the foreground; each shard catches a blinding first burst of golden-amber and sakura-pink sunrise light tearing open the dark indigo sky behind her. [10-15s] As speed ramps back up into pure euphoria, the flying crystal shards transform mid-air into swirling pale-pink cherry blossom petals bathed in warm golden morning light as the night completely gives way to a breathtaking sunrise sky. Pure cinematic catharsis. No text, no subtitles, no watermarks.

---

## Act VII：Dawn Integration — 涙も夜明けも積分した軌跡（`02:55.00 – 03:14.40`）

### S18｜ラスサビ Pt.1：夜明けの屋上・積分された黄金の光と桜吹雪
- **タイムコード**: `02:55.00 – 03:05.20`（採用尺 `10.20s` / 生成尺 `11s`）
- **音楽・歌詞**:
  - `02:55.0–03:00.4`: `Solve it now!` / `答えはこの手の中`
  - `03:00.4–03:05.2`: `涙も夜明けも 積分した軌跡`
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image8` (`ref_08_dawn_rooftop_sakura.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 画面左半分の広大な朝焼けの空（黄金の空に映える白＋深いネイビー影のタイポグラフィ）
- **演出・カメラワーク**:
  - **最大音圧・感情のカタルシス爆発！** `@Image8` の夜明けの学校屋上。
  - 目覚め始めた東京の街並みの上空に、繊細な黄金とシアンの光る曲線が大きく弧を描き、その曲線の下側の空間すべてを温かい朝日の光が満ちていく（**「積分した軌跡」の美しい視覚メタファー！**）。
  - 1Aの消しカスから伏線を張っていた**無数の桜の花びら**が朝の風に乗って屋上を豪快に舞い上がり、アオイはノートを胸に抱え、朝日に輝く瞳で誇らしく微笑みながら風を受ける！
- **Muse Video 2 Prompt**:
  > Glorious, emotionally cathartic Japanese theatrical anime final chorus shot directly matching @Image8 and character @Image1. Sweeping wide-to-medium cinematic camera glides across a Japanese high school rooftop overlooking a vast waking Tokyo cityscape flooded with warm golden-amber and soft sakura-pink sunrise light, while the upper zenith retains a crisp touch of deep cobalt blue. Delicate sweeping ribbons of golden-cyan light curve gracefully across the morning sky as warm sunlight fills the radiant space beneath them. Thousands of luminous pale-pink cherry blossom (sakura) petals swirl abundantly on the brisk morning breeze around @Image1; standing on the right third near the chain-link fence, her dark bob hair and navy hoodie flutter in the wind, cyan hairpin catching the sun, hugging her open math notebook gently against her chest with a radiant, proud, triumphant smile. Generous open golden sunrise sky on the left half. Makoto Shinkai / Kyoto Animation pinnacle lighting. No text, no subtitles, no watermarks.

---

### S19｜ラスサビ Pt.2 ＋ タグ：`世界に刻むんだ 私のQ.E.D.` → `3, 2, 1, Q.E.D.`
- **タイムコード**: `03:05.20 – 03:19.80`（採用尺 `14.60s` / 生成尺 `15s`）
- **音楽・歌詞**:
  - `03:05.2–03:10.4`: `Break through the night,` / `極みの向こう側へ`
  - `03:10.4–03:14.7`: `世界に刻むんだ 私のQ.E.D.`
  - `03:14.2`: 一瞬のブレイク → `03:15.8–03:19.8`: **`3, 2, 1, Q.E.D.`**
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image8` (`ref_08_dawn_rooftop_sakura.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: 前半は左上の青〜金グラデ空。`03:15.8–03:19.8` は画面中央に大きく力強く `3` → `2` → `1` → **`Q.E.D. ∎`**
- **演出・カメラワーク**:
  - `[0–9.2s]` 屋上のアオイをぐるっと逆光で回り込む壮大なヒーローショット。アオイが銀色のシャープペンシルを朝日の空へ高々と掲げると、ペン先に朝の太陽が重なり眩いレンズフレアが弾ける。
  - `[9.2–15s]` 楽曲の `3, 2, 1, Q.E.D.` キメ連打に完全同期するスタッカート演出（S01の深夜カウントダウンとの完璧な対比！）：
    - (`3`) 朝日に照らされた方眼ノート上のシャープペンシル先端クローズアップ
    - (`2`) 涙の跡ひとつなく晴れやかに輝くアオイの瞳のクローズアップ
    - (`1`) ノートの一番下に力強く最後の1本（証明完了の線）を引き切る手元
    - (`Q.E.D.`) 朝の光が画面全体へ爽やかに白く弾け、静謐なエピローグ S20 へ繋がる！
- **Muse Video 2 Prompt**:
  > Triumphant Japanese theatrical anime climax and rapid rhythmic coda matching @Image8, @Image1, and @Image2. [0-9s] Heroic sweeping low-angle orbit around @Image1 on the sunlit dawn rooftop amidst swirling sakura petals and golden sunrise clouds; she raises her silver mechanical pencil proudly toward the bright morning sky as warm golden lens flare blooms brilliantly behind her silhouette. [9-15s] Crisp, punchy 4-beat rhythmic montage echoing the opening in bright morning light: (beat 1) macro close-up of the silver mechanical pencil tip poised over a sunlit graph-paper notebook; (beat 2) tight close-up of @Image1's bright, joyous morning-lit eyes; (beat 3) decisive final confident stroke drawn at the bottom of the notebook page; (beat 4) radiant burst of clean golden-white and faint cyan morning light washing cleanly across the frame. No text, no letters, no subtitles, no watermarks.

---

## Act VIII：Morning Epilogue — 証明の余韻と終幕（`03:19.80 – 03:38.41`）

### S20｜アウトロ＆エピローグ：朝の光が差す自室 → 澄んだ空と `Q.E.D. ∎`
- **タイムコード**: `03:19.80 – 03:38.41`（採用尺 `18.61s` / 生成尺 `19s`）
- **音楽・歌詞**: 爽快なアウトロリフ＋ボーカルフェイク（`03:19.8–03:34.2`） → 最終キメヒット（`03:34.2`） → 余韻フェードアウト（`03:38.41`）
- **参照画像**: `@Image1` (`ref_01_aoi_character_sheet.jpg`), `@Image8` (`ref_08_dawn_rooftop_sakura.jpg`), `@Image2` (`ref_02_midnight_desk.jpg`)
- **歌詞・HUD配置（Safe Zone）**: `03:31.0–03:38.41` 朝の澄んだ空の中央に、静かに浮かび上がるエンドカード **`Q`** / **`Q.E.D. ∎`** / **`数極 — i want`**
- **演出・カメラワーク**:
  - **旧版の「13秒間ずっと青単色」を完全に生まれ変わらせる感動のエピローグ！**
  - `[0–8s]` 1Aと同じアオイの自室の机（`@Image2` の完全な朝バージョン！）。夜の闇は消え、開いた窓から爽やかな朝の陽光が差し込み、白いレースカーテンが風になびく。机の上にはびっしり解き終えた方眼ノートと、静かに置かれたタブレット、そして風に運ばれてきた桜の花びらが1枚ノートの上に舞い降りる。
  - `[8–14s]` アオイがノートをパタンと心地よく閉じ、窓辺で柔らかな朝風を受けながら、晴れやかな笑顔で街の向こうの青空を見つめる。
  - `[14–19s]` カメラが窓の外へ静かにチルトアップし、コバルトブルーから朝白へ溶ける澄み切った青空と舞う数枚の桜の花びらを映し出す。`03:34.2` の最後のバンドヒットでエンドロゴが鮮明に定まり、`03:38.41` の余韻とともに美しくフェードアウト。
- **Muse Video 2 Prompt**:
  > Serene, heartwarming Japanese theatrical anime ending epilogue contrasting @Image2 in warm golden morning daylight, featuring @Image1 and the morning light palette of @Image8. [0-8s] The same Japanese student bedroom desk from @Image2, now transformed by bright, airy morning sunlight streaming through the open window; sheer white curtains billow gently in the fresh breeze as a single pale-pink sakura petal drifts indoors and lands softly on the completed open graph-paper notebook resting beside the sleek dark tablet and silver mechanical pencil. [8-14s] @Image1 gently closes her notebook with quiet satisfaction, stands by the sunlit window, and looks out over the bright waking city with a warm, proud, relaxed smile (matching the morning smile portrait in @Image1), sunlight sparkling on her cyan hairpin. [14-19s] The camera tilts smoothly upward out the window into an expansive, crystal-clear morning sky transitioning from deep cobalt blue at the top to soft warm golden-white near the horizon, with a few sakura petals drifting gently across the clean open sky—holding serenely for the final ending beat. Theatrical Makoto Shinkai finale. No text, no logos, no subtitles, no watermarks.
