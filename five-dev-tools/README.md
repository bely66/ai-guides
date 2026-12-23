# 5 أدوات ببلاش للـ developers اللي بيكتبوا كود مع Claude

دي الـ 5 أدوات اللي في الريل: كل واحدة بتعمل إيه، اللينك بتاعها، وبتضيفها إزاي. الخطوات متاخدة من صفحة كل أداة يوم 2026-12-23. لو سطر مشتغلش، افتح الـ repo وشوف آخر طريقة.

## قبل ما تبدأ

- الأدوات نفسها ببلاش. Claude Code نفسه محتاج اشتراك أو رصيد API.
- الأسطر اللي بتبدأ بـ `/` بتتكتب **جوه** Claude Code. الباقي بيتكتب في الـ terminal.
- دي أدوات من ناس تانية (ما عدا رقم 5). اقرا الـ repo قبل ما تضيفها، وابدأ بواحدة بس.

## 1. Chrome DevTools MCP

من Google. Claude يفتح الموقع في Chrome، يقرا الـ console والـ network، ويدوّر على المشكلة بنفسه. مش محتاج تنسخله الـ error.

- الـ repo: https://github.com/ChromeDevTools/chrome-devtools-mcp
- محتاج: Node.js (نسخة LTS) و Chrome.
- الإضافة:

```
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```

- جرّب: `افتح localhost:3000، اقرا الـ console، وقولي سبب الـ error قبل ما تعدّل حاجة.`
- خد بالك: Google بتجمع إحصائيات استخدام، وده شغّال من الأول. عشان تقفله، حط الـ environment variable دي: `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS=1`
- متفتحش بيه صفحات فيها بيانات حساسة. الـ agent بيشوف اللي في المتصفح.

## 2. Context7

بيجيب لـ Claude الـ docs الجديدة بتاعة الـ library اللي بتستخدمها، بدل ما يخترع function مش موجودة.

- الـ repo: https://github.com/upstash/context7
- محتاج: Node.js 22.13 أو أحدث.
- الإضافة:

```
npx ctx7 setup --claude
```

- السطر ده بيفتحلك تسجيل دخول وبيعملك API key ببلاش.
- جرّب: اكتب طلبك العادي وزوّد في آخره `use context7`.

## 3. Superpowers

بيخلي Claude يخطط الأول، ويكتب الـ test قبل الكود.

- الـ repo: https://github.com/obra/superpowers
- الإضافة:

```
/plugin install superpowers@claude-plugins-official
```

- خد بالك: الشغل بيبقى أبطأ شوية، عشان فيه خطة و test. استخدمه في الـ features، مش في تعديل سطر.

## 4. grill me

skill من Matt Pocock. بتسألك عن كل تفصيلة، قبل ما Claude يبدأ.

- الـ repo: https://github.com/mattpocock/skills
- الإضافة (بتنزّل كل الـ skills اللي في الـ repo):

```
claude plugin install mattpocock-skills@claude-plugins-official
```

- جرّب: `/grill-me` واكتب فكرتك في سطر.
- لو الشغل على كود، جرّب `/grill-with-docs`. نفس الأسئلة، وبتكتبلك القرارات في ملفات المشروع.

## 5. /security-review

موجودة جوه Claude Code. مش محتاج تنزّل حاجة.

- الصفحة: https://github.com/anthropics/claude-code-security-review
- الاستخدام: قبل الـ commit، اكتب:

```
/security-review
```

- بتراجع التغييرات اللي لسه مترفعتش، وتوريك الثغرات اللي لقتها.
- خد بالك: مش بتلاقي كل حاجة. دي مراجعة أولى، مش بديل عن مراجعة security حقيقية.

## تبدأ بإيه؟

1. النهارده: `/security-review` على آخر شغل عندك. مفيش حاجة تتنزّل.
2. لو شغلك web: زوّد Chrome DevTools MCP.
3. لو Claude بيغلط في الـ libraries: زوّد Context7.

تابعني عشان تفهم الـ AI ببساطة: [@mnabilai66](https://www.instagram.com/mnabilai66)
