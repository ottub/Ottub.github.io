# 「Q」PV パワーアップ制作パッケージ（Muse / Muse Video 2 作業指示書）

このディレクトリ（`pv-q-muse/`）は、ホームページ（`Ottub.github.io`）に掲載されている数極イメージソング **「Q」** の現行PV（`assets/q-lyric-video.mp4`）を、**Muse Video 2（`muse-video-2.0`）** を用いて劇場版アニメOP級のシネマティック・リリックMVへアップグレードするための完全設計パッケージです。

---

## 収録ファイル一覧

| ファイル | 役割 |
|---|---|
| `pv-q-muse/README.md` | **本ファイル**。Muse が着手するための手順書・技術仕様・環境上の注意点 |
| `pv-q-muse/DIRECTION.md` | 演出コンセプト（「夜を解く — SOLVE THE NIGHT」）・主人公アオイ設定・カラー設計・3層ハイブリッド方針 |
| `pv-q-muse/LYRICS_TIMELINE.md` | 原典動画の全フレーム目視照合＋音声実測から確定した**正本歌詞・音楽タイムコード表**（`00:00.00–03:38.41`） |
| `pv-q-muse/STORYBOARD.md` | 全20ショット（`S01`〜`S20`）の詳細絵コンテ・カメラ演出・Muse Video 2 英語プロンプト・安全領域指定 |
| `pv-q-muse/SHOTLIST.json` | 自動実行・バッチ処理用の機械可読マニフェスト（全8リファレンス定義・全20ショットの秒数／プロンプト／歌詞キュー） |
| `pv-q-muse/references/` | Muse Video 2 の `@Image` 入力用リファレンス画像群（`ref_01_aoi_character_sheet.jpg` ほか） |
| `pv-q-muse/storyboard/` | 視覚確認用の絵コンテボード画像 |

---

## Muse 作業手順（ステップ・バイ・ステップ）

### Step 0：原典バックアップと音声スライスの準備
1. 作業用一時ディレクトリ（例：`pv-q-muse/work/`、最終コミット対象外）を作成し、原典音声マスターを無劣化抽出する：
   ```bash
   mkdir -p pv-q-muse/work/audio_slices pv-q-muse/work/clips pv-q-muse/work/overlays
   ffmpeg -y -i assets/q-lyric-video.mp4 -vn -c:a copy pv-q-muse/work/master_audio.m4a
   ```
2. `SHOTLIST.json` の各ショット `audio_slice_range_sec`（すべて30秒以内）に従い、Muse Video 2 の `reference_audios`（`@Audio1`）用音声ガイドを切り出す（MP3またはWAV）：
   ```bash
   # 例: S01 (0.0s -> 12.0s)
   ffmpeg -y -i pv-q-muse/work/master_audio.m4a -ss 0.0 -t 12.0 -c:a libmp3lame -b:a 128k pv-q-muse/work/audio_slices/S01.mp3
   ```

### Step 1：リファレンス画像の確認（全8枚 生成・検収済み）
- 主人公アオイ三面図（`ref_01_aoi_character_sheet.jpg`）および全幕キーフレーム（`ref_02`〜`ref_08`）の**全8枚はすでに生成・キャラクター一貫性検収済み**で `pv-q-muse/references/` に配置済みです（一覧俯瞰は `pv-q-muse/storyboard/visual_board.jpg`）。
- そのまま `SHOTLIST.json` の `reference_images` に従って Muse Video 2 へ入力してください（差し替えや派生カットを作りたい場合のみ、各エントリの `fallback_prompt` を用いて `muse-image-2.0` で追加生成可能）。
- **重要**: すべてのリファレンス画像は「文字なし・枠線なし・アオイの左前髪の光るシアン中空くさび型ヘアピンと濃紺パーカー／白シャツ／コバルトリボン一致」で統一済みです。

### Step 2：Muse Video 2（`muse-video-2.0`）で全20ショットを生成
- `SHOTLIST.json` の `shots` 配列（`S01`〜`S20`）を順に（または並列バッチで）生成します。
- 共通パラメータ：
  - `model`: `"muse-video-2.0"`
  - `aspect_ratio`: `"16:9"`（出力 `1280x720`, `24fps`）
  - `duration`: 各ショットの `generate_duration_sec`（整数 `5〜19` 秒、合計 `227秒`、API概算約 `\$18.16`）
  - `reference_images`: 各ショットの `reference_images` 配列順（先頭が `@Image1`、次が `@Image2`…）
  - `reference_audios`: 対応する `pv-q-muse/work/audio_slices/<ID>.mp3`（`@Audio1` としてリズム同期の参考に供給）
  - `previous_video`（任意）: `S17` は `S16` からの連続アクションのため、繋ぎを滑らかにしたい場合は `S16` の生成クリップを `previous_video` として継続生成してよい。
- 各クリップ生成後、**必ずキーフレームを目視検収**すること：
  - アオイの顔・髪型・シアンヘアピン・服装が崩れていないか
  - 意図しない文字化けテキストが画面内に出ていないか
  - 不自然な指・物理破綻がないか（NG時は該当ショットのみ `edit` または再生成）

### Step 3：拍合わせ編集（正確に `218.41秒` へタイムライン結合）
- 各生成クリップ（`generate_duration_sec`）の音声を破棄（`-an`）し、`SHOTLIST.json` の `target_duration_sec`（合計 `218.41秒`）に合わせて**楽曲の拍頭でフレーム単位（24fps）のトリミング＆結合**を行う。
- 転換指定（`transition_out`）の反映：
  - `flash_cut_cyan_white`: S01→S02、S05→S06、S11→S12、S15→S16 で `0.15〜0.25s` の鋭いシアンホワイト・フラッシュトランジション
  - `soft_dip_dark`: S13→S14（Cメロ突入の `02:04.0` 無音ブレイク）で短い暗転ディップ
  - `bloom_cut_gold` / `bloom_cut_white`: S17→S18（ラスサビ夜明け爆発）、S19→S20（`Q.E.D.` 解放）で眩い光のブルーム転換
  - `fade_to_navy_black`: S20 ラスト（`03:36.5–03:38.41`）で濃紺黒（`#080F0D` または `#0A1124`）へ緩やかにフェードアウト

### Step 4：キネティック歌詞＆数学HUDオーバーレイ合成
- `index.html` の記載（「リリックビデオです。歌詞は映像の中に表示されます。」）を守るため、`SHOTLIST.json` の `overlay_cues` および `LYRICS_TIMELINE.md` の正本歌詞を**高精細な日本語タイポグラフィで映像上に合成**する。
- **デザイン指針**:
  - 書体: サイト内資産 `assets/ZenKakuGothicNew-Bold.woff2` / `ZenKakuGothicNew-Black.woff2`（日本語）＋ `assets/Poppins-Bold.ttf`（英字・数字）を活用し、ホームページ全体と統一感を出す。
  - 可読性: 各ショットの `safe_zone` に配置し、明るい夜明けシーン（S18〜S20）では文字に上品な濃紺ドロップシャドウまたは極薄暗幕グラデーションを添えてコントラストを確保する。
  - 原典オマージュHUD: `S02` の `[ No.01 / Q ]`、`S15/S16` の `x → ∞`、`S17` の `∴`、`S19` の `3, 2, 1, Q.E.D. ∎`、`S20` のエンドカード `Q / Q.E.D. ∎ / 数極 — i want`。
- **⚠️ Mac 環境の重要技術メモ**:
  - この Mac に導入されている Homebrew 版 `ffmpeg` は **`drawtext` / `subtitles` / `ass` フィルタ非搭載**です。
  - 歌詞オーバーレイは **HTML+CSS/SVG（Playwright / Chromium 透過キャプチャ）または Python Pillow** で 1280x720 透過PNG連番（または透過 ProRes 4444 / WebM）として生成し、`ffmpeg -filter_complex "[0:v][1:v]overlay=0:0:shortest=1"` で合成してください。

### Step 5：原典音声の最終結合・Web最適化・ポスター差し替え
1. 歌詞合成済みの映像と原典音声マスターを結合し、Web再生向けに最適化（`+faststart`、CRF 19〜21、目標サイズ 25〜45MB）：
   ```bash
   ffmpeg -y \
     -i pv-q-muse/work/video_with_lyrics.mp4 \
     -i pv-q-muse/work/master_audio.m4a \
     -map 0:v:0 -map 1:a:0 \
     -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -r 24 -crf 20 -preset slow \
     -c:a copy \
     -movflags +faststart \
     assets/q-lyric-video.mp4
   ```
2. サムネイル `assets/q-lyric-poster.jpg` を完成版の最も映えるヒーローカット（推奨：S18 夜明け屋上＋桜吹雪のフレームに洗練された `[ No.01 / Q ]` タイトルを重ねた 1280x720 JPEG）へ差し替える。
3. 最終検収：
   - `ffprobe assets/q-lyric-video.mp4` で `1280x720`, `24fps`, `~218.41s`, `aac 48000Hz stereo` を確認
   - 主要タイムコード（00:11, 00:38, 00:55, 01:30, 01:50, 02:12, 02:48, 03:02, 03:18, 03:35）をフレーム抽出し、音ズレ・文字切れ・キャラ崩れがないことを目視確認
   - 一時ファイル（`pv-q-muse/work/`）は git に含めないこと
