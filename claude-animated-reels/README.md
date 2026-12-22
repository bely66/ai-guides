# ANIMATE: 4 أدوات مجانية تخلّي Claude يعمل ريل متحرك

دي الـ 4 أدوات اللي في الريل. كلهم open source ومجانيين. الخطوات متاخدة من صفحة كل أداة يوم 2026-12-21. لو سطر مشتغلش، افتح الصفحة وشوف آخر طريقة.

ريلز @mnabilai66 المتحركة معمولة بكود بتاعنا، مش بالأدوات دي. الأدوات دي أسهل طريق تبدأ بيه إنت.

## قبل ما تبدأ

- محتاج Claude Code على جهازك.
- الأسطر اللي بتبدأ بـ `npx` محتاجة Node.js. والأسطر اللي بتبدأ بـ `claude` بتتكتب في الـ terminal.
- ابدأ بأداة واحدة بس: رقم 1.

## 1. HyperFrames (من HeyGen): المشهد صفحة ويب، والنتيجة فيديو

Claude يكتب كل مشهد كأنه صفحة ويب، وHyperFrames يحوّلها لـ MP4.

```
npx skills add heygen-com/hyperframes
npx hyperframes init my-video
npx hyperframes preview
npx hyperframes render
```

- محتاج Node.js 22.19 أو أحدث، وFFmpeg.
- الرخصة: Apache 2.0. الصفحة: https://github.com/heygen-com/hyperframes

## 2. Blender: مجسمات 3D بالكود

Blender برنامج 3D مجاني. الـ plugin ده بيخلّي Claude يتحكم فيه ويبني المشهد.

- نزّل Blender من https://www.blender.org
- الـ plugin (مش من Blender نفسها): https://github.com/ahujasid/mcp-for-blender
- الإعداد (محتاج uv):

```
uvx mcp-for-blender setup
```

- اقفل Claude وافتحه تاني، افتح Blender، واطلب منه يبني حاجة.

## 3. Earshot: ودان لـ Claude

Claude مبيسمعش. Earshot بيعمل المؤثرات الصوتية بالكود، وبيسمع أي ملف ويوصفه بالكلام.

```
npx skills add Leonxlnx/earshot
```

- الأداة نفسها بتتنزّل من GitHub بـ pip، مش من PyPI. الخطوات في الصفحة: https://github.com/Leonxlnx/earshot
- الرخصة: MIT.

## 4. Openverse: صور وأصوات رخصتها مفتوحة

محرك بحث للصور والأصوات اللي مسموح تستخدمها.

- الموقع: https://openverse.org
- كل ملف ليه رخصته. بعضها لازم تكتب اسم صاحبه. اقرا الرخصة قبل ما تنزّل الريل.

## prompt تبدأ بيه

```
اعملي ريل 9:16 مدته 30 ثانية عن [الموضوع] بـ HyperFrames.
اكتب السكريبت الأول وورّيهولي قبل ما تعمل المشاهد.
كل مشهد فيه حاجة واحدة بتتحرك، والكلام مكتوب فوق.
```

## قبل ما تنزّل

- راجع كل جملة وكل رقم بنفسك. Claude ممكن يغلط.
- اتأكد إن كل صوت وصورة رخصتهم تسمح.

تابعني عشان تفهم الـ AI ببساطة: [@mnabilai66](https://www.instagram.com/mnabilai66)
