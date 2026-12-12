# BellSupport Hub（湘南ベルマーレ 非公式サポーターアプリ）

> **※非公式サポーターアプリ**  
> 本アプリは湘南ベルマーレおよびJリーグとは一切関係のない個人の非公式アプリです。  
> クラブ公式のエンブレム・ロゴ・マスコット画像、選手の実写写真、公式記事や楽曲歌詞の無断転載は行っていません。

## 主な機能

- **ホーム**：次節カード（Jリーグチケットリンク付）、直近戦績バッジ（W/D/L）、ミニ順位表（湘南ベルマーレ行ハイライト・全順位展開）
- **試合・観戦**：すべて / 予定 / 結果 / 観戦済フィルタ、各試合の「観戦済」トグル（`localStorage` 保存＆勝敗・勝率自動集計）、試合詳細（3-1-4-2フォーメーション図・控え・スタッツ）
- **選手名鑑**：ポジションフィルタ（GK/DF/MF/FW）＋背番号・選手名・カナ検索、出場・ゴール・アシスト表示
- **スタジアム・応援**：レモンガススタジアム平塚の徒歩/平塚駅北口11番バス案内（土日祝/平日切替・神奈中公式リンク）、チャント集（検索・カテゴリフィルタ・片手で見やすい大文字拡大表示）
- **オフライン対応**：`public/api/v1/*.json` を `fetch` し `localStorage` にキャッシュ。通信失敗・オフライン時も初期データで表示崩れなく動作します。

## 静的JSON API（GitHub Pages配信）

- `public/api/v1/meta.json`（更新日時・シーズン一覧）
- `public/api/v1/seasons/{シーズンID}.json`（順位表・試合・選手。例: `2026-27.json`）
- `public/api/v1/videos.json`（公式YouTube動画の一覧とタグ）
- `public/api/v1/stadium_guide.json`
- `public/api/v1/club_history.json`

## 開発・ビルド

```bash
npm install
npm run dev
npm run build
```

## 公式動画の自動取り込み（GitHub Actions）

[.github/workflows/sync-videos.yml](.github/workflows/sync-videos.yml) が月・木の 08:00 JST に [scripts/sync-youtube-videos.mjs](scripts/sync-youtube-videos.mjs) を実行し、湘南ベルマーレ公式・Jリーグ公式の YouTube RSS から新着動画を `public/api/v1/videos.json` に追加して、確認用のPRを作ります。

- Gemini API キーをリポジトリの Secret `GEMINI_API_KEY` に入れると、タグ付けと試合・選手のひも付けを Gemini で行います（なければルールベース）。
- PRを作るには、組織とリポジトリの両方の **Settings → Actions → General → Workflow permissions** で「Allow GitHub Actions to create and approve pull requests」をオンにしておく必要があります。
- 試合結果・順位表（`seasons/*.json`）には自動更新の仕組みがなく、PRで更新しています。

## 公開URL（GitHub Pages）

- アプリ本体：`https://bellsupport-hub.github.io/`
- JSON配信例：`https://bellsupport-hub.github.io/api/v1/meta.json`
