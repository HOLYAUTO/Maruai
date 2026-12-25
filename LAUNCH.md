# 公開即応マニュアル（LAUNCH）

> 2026-12-25 更新：正式なURL（www.丸愛装業.com）と検索エンジンへの公開は `lib/seo.ts` で決める。Vercel の本番デプロイは index 許可、プレビューは noindex。`NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_SITE_ENV` は使わない。

目標：**友達のOKが出た瞬間に、数分で本番公開できる状態**にしておく。
ポイントは「stagingで本番同等に動かす（ただし noindex）」→「フラグとドメインだけ切り替える」。

---

## A. いま準備しておくこと（OK前・自分だけで完了できる）

1. **Supabase**：プロジェクト作成 → `supabase/schema.sql` 実行（阿見シードまで入る）
2. **GitHub**：このプロジェクトをpush
3. **Vercel**：GitHubリポを接続。環境変数をセット：
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. プレビューのデプロイで**本番同等に動く**（noindex）。友達にはプレビューのURLを見せる。
5. **DNSのTTLを下げておく**（ドメインの向き先を変える場合）。例：3600→300。切替が即反映になる。
6. GA4プロパティ・Search Consoleのアカウントだけ先に用意（検証は公開後）。

> プレビューでは `robots.txt` が全Disallow＋全ページ `noindex` になる仕組み済み（`lib/seo.ts` の `IS_PRODUCTION`）。安心して公開URLを共有できる。

---

## B. OKが出た瞬間にやること（数分〜DNS反映待ち）

1. 実素材を反映してpush（写真／各市intro／`［　］`差し替え／geo座標）
2. main にマージして本番にデプロイ → **robotsがallowに・noindexなし**
3. Vercelに**本番ドメインを追加** → DNS切替（TTL下げ済みなら即〜数分）
4. 旧サイトがある場合は**旧URL → 新URLへ301リダイレクト**
5. **Search Console**で所有権確認 → `sitemap.xml` を送信
6. GA4 計測開始

---

## C. 公開直後の確認（5分チェック）

- [ ] `https://本番/robots.txt` が `Allow: /` ＋ sitemap 行になっている
- [ ] トップのソースに `noindex` が**残っていない**
- [ ] `https://本番/sitemap.xml` が出る
- [ ] LocalBusiness を Rich Results Test でエラー0
- [ ] スマホ表示・電話/LINEリンク・シミュレーターが動く

---

## D. 公開後（集客・継続）

- **Googleビジネスプロフィール**整備＋クチコミ獲得（地域集客の最大レバー。NAPをサイトと一致）
- 施工事例・各市intro・コラムを追加（ISRなのでビルド不要）

---

### 切替まとめ（これだけ覚えればOK）
```
プレビュー : ブランチを push      （noindex）
本番公開   : main にマージ         （index 許可）＋ 本番ドメイン接続
```
