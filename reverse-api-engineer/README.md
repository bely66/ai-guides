# Reverse API Engineer quick start

حوّل أي موقع لـ API client جاهز، من غير ما تكتب scraping script بإيدك.

**Reverse API Engineer**: tool مفتوح المصدر. بتديله الموقع وتقوله عايز داتا إيه، وهو يطلّعلك كود جاهز يسحب الداتا دي.

- الـ repo: https://github.com/kalil0321/reverse-api-engineer
- GitHub stars: 6.6k (يوم 21-12-2026)
- الـ license: MIT (مجاني)
- بيشتغل مع Claude Code و Codex و Cursor و OpenCode

`@mnabilai66`

---

## 1 · بيشتغل إزاي؟

1. بتديله موقع وهدف. مثال: "fetch all Apple jobs".
2. browser بيفتح الموقع. يا إنت اللي بتتصفح، يا AI agent بيتصفح مكانك.
3. الـ tool بيسجّل كل الـ requests اللي الموقع بيبعتها للـ backend بتاعه.
4. الـ model بيقرا الـ requests دي، ويكتبلك API client شغال.

الكود بيطلع بـ Python أو JavaScript أو TypeScript أو Go أو Java أو C# أو PHP أو Ruby.

---

## 2 · محتاج إيه؟

- **Python 3.11 أو أحدث.**
- **Node.js 20.19 أو أحدث** للـ agent mode.
- **model يكتب الكود.** الـ default هو Claude. ممكن تختار OpenCode أو Codex أو Cursor أو Copilot من `/settings`.
- **نظام تشغيل مدعوم:** Linux أو macOS (Apple Silicon) أو Windows 64-bit.

**خد بالك:** الـ tool نفسه مجاني. الـ model اللي بيكتب الكود ممكن يكون بفلوس، حسب اللي تختاره. الـ README بيقول إن OpenCode فيه models مجانية.

---

## 3 · سطّبه

```bash
uv tool install reverse-api-engineer
```

أو:

```bash
pip install reverse-api-engineer
```

---

## 4 · شغّله

```bash
reverse-api-engineer
```

واكتبله اللي إنت عايزه بالإنجليزي:

```
> fetch all apple jobs from their careers page
```

النتيجة بتتحفظ في فولدر `./scripts/` وفيه `api_client.py` و `README.md` و `example_usage.py`.

بتبدّل بين الـ modes بـ **Shift+Tab**:

| Mode | بيعمل إيه |
|------|-----------|
| `manual` | إنت اللي بتتصفح، والـ AI يكتب الـ client من الـ requests |
| `agent` | AI agent بيتصفح لوحده |
| `engineer` | يعيد كتابة الـ client من تسجيل قديم |

---

## 5 · استخدمه من جوه Claude Code

```bash
npx skills add kalil0321/reverse-api-engineer
```

وبعدها اطلب من الـ agent بتاعك. مثال:

```
get me a typed client for the job search on this careers page
```

---

## 6 · سطر واحد من غير أسئلة

```bash
reverse-api-engineer agent --prompt "capture the public jobs api" --url https://example.com/jobs --json
```

---

## 7 · قبل ما تستخدمه

- اقرا شروط الاستخدام بتاعة الموقع الأول. مواقع كتير، زي LinkedIn و Instagram، بتمنع سحب الداتا أوتوماتيك.
- اسحب داتا عامة بس. متسحبش داتا شخصية لناس.
- متبعتش requests كتير ورا بعض. ممكن الموقع يقفل الحساب أو الـ IP بتاعك.
- الـ client بيكلم نفس الـ backend بتاع الموقع. لو الموقع غيّر الـ backend ده، شغّل الـ tool تاني.
