import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Sparkles, Heart, Leaf, Droplets, Headphones, Scissors, Smile, Phone, Calendar, Clock, User } from "lucide-react";
import { motion } from "framer-motion";

// ほぐしカッサ サロンHP（1ファイル）
// Tailwind + shadcn/ui を想定。必要に応じてテキストや価格は編集してください。

const Feature = ({ icon: Icon, title, children }: any) => (
  <div className="flex items-start gap-3">
    <div className="mt-1"><Icon className="w-5 h-5" aria-hidden /></div>
    <div>
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
    </div>
  </div>
);

const MenuCard = ({ title, lead, time, price, tags = [] as string[], children }: any) => (
  <Card className="h-full">
    <CardHeader>
      <CardTitle className="flex items-center justify-between gap-3">
        <span>{title}</span>
        <div className="flex gap-2 flex-wrap">
          {tags.map((t: string) => (
            <Badge key={t} variant="secondary">{t}</Badge>
          ))}
        </div>
      </CardTitle>
      {lead && <p className="text-sm text-muted-foreground">{lead}</p>}
    </CardHeader>
    <CardContent className="space-y-3">
      <ul className="list-disc pl-5 text-sm space-y-1">{children}</ul>
      <div className="flex items-center justify-between pt-3 border-t">
        <div className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4"/> {time}</div>
        <div className="text-lg font-semibold">{price}</div>
      </div>
    </CardContent>
  </Card>
);

export default function SalonHome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-60" aria-hidden>
          <div className="absolute -top-24 -right-32 w-[480px] h-[480px] bg-teal-100 rounded-full blur-3xl"/>
          <div className="absolute -bottom-24 -left-32 w-[520px] h-[520px] bg-emerald-100 rounded-full blur-3xl"/>
        </div>
        <div className="container max-w-5xl mx-auto px-4 py-20">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-center space-y-6">
            <Badge className="rounded-full px-3 py-1">新しいカッサ体験</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">痛くない、やさしい<strong className="ml-2">ほぐしカッサ</strong></h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              専門用語よりも、心地よさと実感を。コリをやわらげ、めぐりを整えて、施術後はすっと心まで晴れる——そんなカッサを目指しています。
            </p>
            <div className="flex justify-center gap-3">
              <Button size="lg" className="rounded-2xl">ご予約・お問い合わせ</Button>
              <Button size="lg" variant="secondary" className="rounded-2xl">メニューを見る</Button>
            </div>
            <div className="text-xs text-muted-foreground flex items-center justify-center gap-2"><Calendar className="w-4 h-4"/> 初回の方限定：お試し30分コースあり</div>
          </motion.div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="container max-w-5xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Smile className="w-5 h-5"/> 優しく、痛みに配慮</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">「痛そう」のイメージをくつがえす、やさしい圧とリズム。初めての方にも安心の施術です。</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Droplets className="w-5 h-5"/> めぐりを整えてすっきり</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">こわばりをほぐし、血のめぐりを促して、重だるさ・むくみ感を軽やかに。</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5"/> 施術後の晴れやかさ</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">「終わったら心まで晴れた」そんな清々しさを大切にしています。笑顔でお迎えします。</CardContent>
          </Card>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-white border-y">
        <div className="container max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-2">メニュー</h2>
          <p className="text-muted-foreground mb-8">カッサを中心に、目的別にわかりやすく。※時間・価格はサンプルです。実際の内容に合わせて調整ください。</p>

          <div className="grid md:grid-cols-2 gap-6">
            <MenuCard
              title="お試しカッサ（初めての方）"
              lead="まずは30分で“やさしいカッサ”を体験。抵抗がある方にもおすすめ。"
              time="30分"
              price="¥3,900"
              tags={["初回限定","おためし"]}
            >
              <li>圧の好みを確認しながら、肩・首・背中まわりを中心に</li>
              <li>施術前後の体感の違いチェック</li>
            </MenuCard>

            <MenuCard
              title="巡りカッサ（全身）"
              lead="全身の疲れを流して、軽やかに。"
              time="90分"
              price="¥12,000"
              tags={["人気","全身"]}
            >
              <li>背中・肩・首・脚・腕・デコルテをバランスよく</li>
              <li>重だるさ・慢性的なこわばりに</li>
            </MenuCard>

            <MenuCard
              title="ほぐれ巡りカッサ（首・肩 集中）"
              lead="固まった首肩のコリをほぐして、血流を促します。"
              time="60分"
              price="¥8,800"
              tags={["首肩","在宅ワーク"]}
            >
              <li>首〜肩甲骨・デコルテを重点ケア</li>
              <li>PC・スマホ疲れ、巻き肩が気になる方に</li>
            </MenuCard>

            <MenuCard
              title="すっきり脚カッサ（むくみケア）"
              lead="脚の重だるさ・むくみ感をすっきり。"
              time="60分"
              price="¥8,800"
              tags={["脚","むくみ"]}
            >
              <li>太もも〜ふくらはぎ・足首まで流して軽やかに</li>
              <li>立ち仕事・座りっぱなしの方に</li>
            </MenuCard>

            <MenuCard
              title="潤いカッサ（フェイス＆デコルテ）"
              lead="めぐりがよくなることで、肌のツヤ・明るさを後押し。"
              time="45分"
              price="¥7,500"
              tags={["フェイス","ツヤ感"]}
            >
              <li>やさしいタッチでフェイスライン・耳まわり・デコルテ</li>
              <li>仕上げに保湿オイルでしっとり</li>
            </MenuCard>

            <MenuCard
              title="育毛カッサ（ヘッド集中）"
              lead="頭皮を心地よく刺激。リフレッシュ＆ヘアケアの第一歩に。"
              time="40分"
              price="¥6,800"
              tags={["ヘッド","リフレッシュ"]}
            >
              <li>前頭部〜側頭部〜後頭部まで丁寧に</li>
              <li>目の疲れ・思考過多ですっきりしたい方に</li>
            </MenuCard>
          </div>

          {/* OPTIONS */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-3">オプション</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardHeader><CardTitle className="text-base">泡洗顔（フェイス）</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">やさしい泡で古い角質をオフして、カッサ後のしっとり感を後押し。<div className="mt-2 font-semibold">+¥1,500</div></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">アロマブレンド</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">その日の気分・体調に合わせた精油でリラックス度UP。<div className="mt-2 font-semibold">+¥800</div></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">延長10分</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">気になる部位をもう少し丁寧に。<div className="mt-2 font-semibold">+¥1,200</div></CardContent>
              </Card>
            </div>
          </div>

          {/* NON-GUA SHA COURSES */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-3">カッサを使わないコース</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <MenuCard
                title="マッスルリリース"
                lead="足裏から首まわりまで、手技でしっかり筋肉をほぐします。"
                time="60分"
                price="¥8,500"
                tags={["手技","全身"]}
              >
                <li>硬さ・左右差をチェックしながら、ていねいに解放</li>
                <li>散歩や運動の後のケアにも</li>
              </MenuCard>
              <MenuCard
                title="セラピューティックタッチ（アロマ）"
                lead="香りの力で深くリラックス。呼吸が整うケアです。"
                time="45分"
                price="¥6,900"
                tags={["アロマ","リラックス"]}
              >
                <li>やさしい圧で自律神経のバランスを意識</li>
                <li>おやすみ前のメンテナンスに</li>
              </MenuCard>
            </div>
          </div>
        </div>
      </section>

      {/* FLOW */}
      <section className="container max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-6">施術の流れ</h2>
        <div className="grid md:grid-cols-4 gap-4 text-sm">
          <Card>
            <CardHeader><CardTitle className="text-base">1. カウンセリング</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">お悩み・お好みの圧を確認します。</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">2. ウォームアップ</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">軽い手技でからだを温め、めぐりやすく。</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">3. ほぐしカッサ</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">やさしい圧でコリをゆるめ、流れを促します。</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">4. アフター</CardTitle></CardHeader>
            <CardContent className="text-muted-foreground">体感の変化共有とホームケアの簡単アドバイス。</CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-y">
        <div className="container max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-6">よくある質問</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>カッサは痛いですか？</AccordionTrigger>
              <AccordionContent>
                当サロンのカッサは「痛みを避けたやさしい施術」が前提です。圧はその場で調整しますのでご安心ください。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>どのメニューを選べばよいか迷います</AccordionTrigger>
              <AccordionContent>
                初めての方は「お試しカッサ」がおすすめ。お悩み（首肩・脚のむくみ・フェイスなど）に合わせて当日一緒に決められます。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>敏感肌でも大丈夫？</AccordionTrigger>
              <AccordionContent>
                オイルや精油は低刺激のものを使用し、パッチチェックも可能です。ご不安は事前にお知らせください。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* ABOUT & CTA */}
      <section className="container max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">セラピストについて</h2>
            <p className="text-muted-foreground">
              「痛くないほぐしカッサ」で、施術後の清々しさと笑顔をお届けします。専門用語よりも、わかりやすい説明と対話を大切にしています。
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 初めてでも安心の丁寧なカウンセリング</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 強さ・圧はその場で細かく調整</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4"/> 笑顔で心まで晴れる時間を</li>
            </ul>
          </div>
          <Card className="p-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">ご予約・お問い合わせ</h3>
              <p className="text-sm text-muted-foreground">LINE・フォーム・お電話のいずれかで承ります。営業日・時間はカレンダーをご確認ください。</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button variant="secondary" className="w-full"><Phone className="w-4 h-4 mr-2"/>電話</Button>
                <Button className="w-full"><Calendar className="w-4 h-4 mr-2"/>Web 予約</Button>
                <Button variant="outline" className="w-full"><User className="w-4 h-4 mr-2"/>LINE</Button>
              </div>
              <div className="text-xs text-muted-foreground">※ キャンセルポリシー等は予約ページでご確認ください。</div>
            </div>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="container max-w-5xl mx-auto px-4 py-10 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div>© {new Date().getFullYear()} Hogushi Kassa Salon</div>
            <div className="flex items-center gap-3">
              <a className="hover:underline" href="#menu">メニュー</a>
              <span>・</span>
              <a className="hover:underline" href="#">利用規約</a>
              <span>・</span>
              <a className="hover:underline" href="#">プライバシー</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
