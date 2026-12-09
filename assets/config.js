/* ============================================================
   サイト接続設定(本番用)
   下記3つの値を設定すると、会員エリアの
   「資料アップロード/閲覧/DL」と「開催案内のGoogleフォーム発行」が
   実データで動作します。未設定(空文字)の間はサンプル表示になります。

   設定手順は SETUP.md を参照。
   ============================================================ */
window.SITE_CONFIG = {
  // Supabase → プロジェクト設定 → API の「Project URL」
  SUPABASE_URL: "https://kipvhvkjjvpzwpmeipqn.supabase.co",
  // 公開可能キー(publishable/anon)。サイトに掲載してよい種類のキー
  SUPABASE_ANON_KEY: "sb_publishable_D6Uu_fpfIY_ACKXLp-WhbA_96Mf76Jq",
  // Google Apps Script をウェブアプリとしてデプロイしたURL(gas/form-issuer.gs)
  // デプロイ先アカウント: takken.matsudo.official@gmail.com (松戸支部)
  GAS_FORM_URL: "https://script.google.com/macros/s/AKfycbwH3yFgFFMcnCvcsuBFakGUYuTt6sLgLPhT5KFd4tJqmVmTwK00DbF0ArCPwNcC_pro/exec",
  // GAS側の SECRET と同じ文字列(簡易な悪用防止)
  GAS_SECRET: "matsudo-form-2026",
  // 先方の確認期間中だけ true。新デザインの会員エリアの鍵を、パスワードなしで開けるようにする
  // (事務局ログインは対象外)。本番のパスワードが決まったら false にする
  SKIP_PASSWORDS: true,
  // 会員一覧(新デザイン)で表示する列。false にすると隠す(データと管理画面の入力欄は残る)
  MEMBER_COLUMNS: { hours: false, business: false },
};
