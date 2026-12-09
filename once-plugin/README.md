# ONCE: الـ plugin اللي بيخلّي Claude Code ميسألكش نفس السؤال مرتين

**once** plugin لـ Claude Code، open source. بيحفظ القرارات اللي بتقولها وانت شغال، مين قالها وإمتى وليه، ويرجّعها في الـ sessions الجاية في المكان اللي يخصها بس.

الـ repo: https://github.com/bely66/once

## بيعمل إيه؟

| الشغلانة | إزاي |
|---|---|
| يفتكر اللي اتفقتوا عليه | Claude بيكتب القرار بـ `once add`، مع مين قاله، التاريخ، والسبب |
| يعرف إمتى القاعدة تخلص | القاعدة ممكن تخلص لوحدها: branch اتعمله merge، tag اتعمل، تاريخ عدّى، أو path اتمسح |
| القاعدة في مكانها بس | القاعدة ممكن تبقى مربوطة بفولدر أو تاسك، وتظهر بس لما الشغل يوصل هناك |
| يتعلم من الغلط | لما command يفشل وبعدين يشتغل بعد خطوة setup، بيحفظ الدرس |
| يمنع تكرار الغلط | لو قاعدة مكتوبة اتكسرت تاني، بتتحول لـ block، والـ action بيترفض |
| مفيش secrets | الـ passwords والـ keys بتتمسح قبل أي حفظ |

## التسطيب

محتاج macOS أو Linux، و `git`، و `python3` 3.9 أو أحدث.

جوّه Claude Code:

```
/plugin marketplace add bely66/once
/plugin install once@once
```

أو من غير تسطيب، من نسخة على جهازك:

```
git clone https://github.com/bely66/once
claude --plugin-dir /full/path/to/once/solution
```

## جرّبه في 3 خطوات

1. قول لـ Claude قاعدة وانت شغال، مثلًا: "سيب صفحة الـ pricing لحد ما الـ redesign branch يتعمله merge".
2. اقفل الـ session وافتح واحدة جديدة، واطلب حاجة بتلمس الصفحة دي. هتلاقي Claude فاكر القاعدة وسايب الصفحة.
3. اعمل merge للـ branch. القاعدة بتخلص لوحدها.

الـ commands كلها: `once help`. التفاصيل في الـ README بتاع الـ repo.
