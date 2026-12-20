# 5 skills ببلاش لـ Claude، قبل ما تنزّل الريل الجاي

دي الـ 5 skills اللي في الريل: بتعمل إيه، الـ repo بتاعها، وبتضيفها إزاي. الخطوات متاخدة من صفحة كل repo يوم 2026-12-20. لو سطر مشتغلش، افتح الـ repo وشوف آخر طريقة.

## قبل ما تبدأ

- الأسطر اللي بتبدأ بـ `/plugin` بتتكتب **جوه** Claude Code.
- الأسطر اللي بتبدأ بـ `npx` بتتكتب في الـ terminal، ومحتاجة Node.js.
- دي أدوات من ناس تانية. اقرا الـ repo قبل ما تضيفها، وابدأ بواحدة بس.

## 1. Instagram Agent Skill

13 skill للإنستجرام: سكريبت الريل، الـ caption، الـ carousel، وخطة الأسبوع. فيها أداة بتقيّم الـ hook.

- الـ repo: https://github.com/Jakeschincariol/instagram-agent-skill
- الإضافة:

```
/plugin marketplace add Jakeschincariol/instagram-agent-skill
/plugin install instagram-agent
```

- جرّب: `/ig-reel` واكتب فكرة الريل.
- خد بالك: أداة الدرجات بتقرا الـ hooks الإنجليزي بس. واللي عملها كاتب إنها مش بتتوقع المشاهدات.

## 2. Marketing Skills

53 skill للتسويق: كتابة، إعلانات، SEO، إيميلات. الـ skill اللي اسمها `social` بتمنع الجمل اللي شكلها AI.

- الـ repo: https://github.com/coreyhaines31/marketingskills
- الإضافة (بتختار اللي محتاجه من القايمة):

```
npx skills add coreyhaines31/marketingskills
```

## 3. Remotion Skills

الـ skills الرسمية بتاعة Remotion. Claude يكتبلك الفيديو كود.

- الـ repo: https://github.com/remotion-dev/skills
- الإضافة:

```
npx skills add remotion-dev/skills
```

- خد بالك: Remotion نفسه ليه رخصة خاصة. لو هتستخدمه في شركة، راجعها الأول.

## 4. remocn

أكتر من 900 animation جاهزة للفيديوهات اللي بتتعمل بـ Remotion. محتاج رقم 3 معاه.

- الـ repo: https://github.com/Remocn/remocn
- الإضافة:

```
npx skills add Remocn/remocn
```

## 5. Skill Creator

من Anthropic، الشركة اللي عاملة Claude. بتساعدك تعمل skill بتاعتك إنت.

- الـ repo: https://github.com/anthropics/skills/tree/main/skills/skill-creator
- الإضافة:

```
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
```

### الـ prompt بتاع "يكتب بأسلوبك"

ابعت لـ Claude أحسن 3 بوستات ليك، واكتب:

```
استخدم skill-creator واعملي skill اسمها my-voice تكتب بأسلوبي من الـ 3 بوستات دول.
طلّع منهم: طول الجملة، الكلمات اللي بكررها، ببدأ إزاي وبقفل إزاي، والكلمات اللي عمري ما بقولها.
بعدها اكتبلي 3 captions بيها، وأنا هقولك إيه اللي مش شبهي.
```

تابعني عشان تفهم الـ AI ببساطة: [@mnabilai66](https://www.instagram.com/mnabilai66)
