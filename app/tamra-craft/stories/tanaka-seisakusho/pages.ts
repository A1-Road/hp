export const PAGE_IDS = ["pan", "work", "join"] as const;
type Form = { h: string; lead: string; fields: string[]; long: string };
/** Where the links of the sample story lead: the product, a work enquiry and a job enquiry. All fictional. */
export const PAGES: { ja: { more: string; back: string; see: string; notice: string; orderOff: string; sendOff: string; rows: [string, string][]; about: string; story: string; work: Form; join: Form } } = {
  ja: {
    more: "Tamra Craftの品", back: "← 記事に戻る", see: "この製品を見る →", notice: "これは見本のページです。会社と製品は架空で、注文や送信はできません。",
    orderOff: "注文する（見本のため動きません）", sendOff: "送信する（見本のため動きません）", about: "この品について", story: "作った人の話を読む →",
    rows: [["作り手", "田中製作所"], ["素材", "鉄"], ["大きさ", "直径24cm／厚さ1.6mm"], ["作り方", "注文を受けてから1枚ずつ作ります"], ["価格", "見本のため未定"], ["発送と修理", "Tamra Craftが承ります"]],
    work: { h: "田中製作所に仕事を相談する", lead: "作りたい物が決まっていなくても、相談できます。", fields: ["お名前・会社名", "メールアドレス"], long: "作りたい物、数、希望の時期" },
    join: { h: "田中製作所で働きたい方へ", lead: "まずは工場を見に来てください。経験は問いません。", fields: ["お名前", "メールアドレス"], long: "気になったこと、見学したい日" },
  },
};
