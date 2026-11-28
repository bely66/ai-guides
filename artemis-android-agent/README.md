# ARTEMIS quick start

خلّي الـ AI agent يختبر الـ app على موبايل Android حقيقي.

**ARTEMIS**: tool مفتوح المصدر من Google. بتكتبله بالإنجليزي العادي، وهو ينفّذ على الموبايل.

- الـ repo: https://github.com/google/artemis
- GitHub stars: 18.2k (يوم 28-11-2026)
- بيشتغل مع Claude Code و Cursor عن طريق MCP
- الـ license: Apache 2.0

@mnabilai66

---

## 1 · محتاج إيه؟

- **موبايل Android أو emulator.** الموبايل لازم يكون مفعّل عليه USB Debugging ومتوصّل بالكمبيوتر.
- **كمبيوتر عليه git.** الـ README فيه خطوات لـ macOS و Linux و Windows.
- **API key لـ model.** ARTEMIS بيشغّل model يشوف الشاشة ويقرّر. لازم key من LLM provider واحد على الأقل، وبتحطّه في ملف اسمه `.env`
- **Claude Code أو Cursor.** ده الـ agent اللي هيدّي الأوامر للموبايل عن طريق MCP.

**مش محتاج تسطّب دول بإيدك:** الـ script بتاع التشغيل بيدوّر على ADB و scrcpy و FFmpeg و Python (uv)، وبيسطّب الناقص لوحده. الـ project محتاج Python 3.12 أو أحدث.

**خد بالك:** أول task بتسطّب على الموبايل service صغيرة اسمها Artemis Accessibility Helper. بتقرا شكل الشاشة، وهتلاقي ليها notification.

---

## 2 · شغّله ووصّله بـ Claude Code

**1. نزّل الـ repo وشغّله**

على macOS و Linux:

```bash
git clone https://github.com/google/artemis.git && cd artemis
./start.sh
```

على Windows PowerShell، بدل السطر التاني:

```powershell
.\start.bat
```

**2. حط الـ API key**

انسخ ملف الـ template، واكتب الـ key في الملف الجديد:

```bash
cp .env.example .env
```

**3. وصّل Claude Code**

الـ script بيسألك تسطّب الـ MCP. ولو عدّيتها، اكتب:

```bash
uv run artemis mcp --install claude
```

بيكتب الـ MCP server في `~/.claude.json` والـ rules في `~/.claude/rules/artemis.md`

**4. اتأكد إن كله تمام**

```bash
uv run artemis doctor
```

وبعدها اقفل Claude Code وافتحه تاني.

الـ script بيفتح كمان console على `http://localhost:8000` فيها شاشة الموبايل live.

---

## 3 · وصّله بـ Cursor وجرّب

من جوّه فولدر `artemis`، بعد خطوة 1 و 2:

```bash
uv run artemis mcp --install cursor
```

بيكتب في `~/.cursor/mcp.json` و `~/.cursor/rules/artemis.mdc`

### 3 أوامر تجربها

الأوامر بالإنجليزي، والتلاتة من الـ README نفسه.

**1 · أسهل تجربة**

> Open Settings, find Battery and tell me current level

بيفتح الـ Settings ويقولك نسبة البطارية. ابدأ بيه عشان تتأكد إن التوصيل شغّال.

**2 · فحص سريع**

> Open System Settings, go to 'Battery', verify battery percentage is displayed, and check for any crash dialogs.

نفس الفكرة، بس بيتأكد إن النسبة ظاهرة وإن مفيش crash dialog.

**3 · اختبار الـ app بتاعك**

> Build the latest changes into an APK, install it on the connected device, open the login screen with a test account, verify if there are any unexpected popups after login, and return screenshots of the final page.

يعمل build، يسطّب الـ APK، يدخل بـ test account، ويرجّعلك screenshots.

---

## 4 · حدوده، بصراحة

- **Android بس.** الـ iOS لسه في الـ roadmap، مش موجود.
- **الـ tool مجاني، الـ model لأ.** الـ license هي Apache 2.0، بس الـ API key بيتحاسب عليه من الـ provider.
- **مش لحظي.** الـ README بيقول: Flash حوالي 3–5s في الخطوة، و Pro حوالي 15–40s.
- **بيسطّب helper على الموبايل.** تشيله بـ `uv run artemis helper uninstall`
- **الـ agent بيتحكم في الشاشة كلها.** جرّب على emulator أو موبايل تجارب، مش موبايلك الشخصي.
- **رقم «أكتر من 99%» من الـ repo نفسه،** على benchmark اسمه AndroidWorld. الـ app بتاعك ممكن يختلف، فراجع الـ screenshots.
- **لسه جديد.** الـ repo اتعمل في أغسطس 2026، والـ version 1.0.

**اعمل follow @mnabilai66** واتعلّم تبني حاجات مجنونة بالـ AI
