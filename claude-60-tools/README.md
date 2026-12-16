# أكتر من 100 حاجة تخلّي Claude فريق شغل كامل

دي الأدوات اللي شفتها في البوست، 10 فرق في كل فريق 6. مع كل أداة: بتعمل إيه، الـ repo بتاعها، وسطر التسطيب في **Claude Code**.

كل سطر هنا اتراجع من الـ README بتاع الـ repo نفسه يوم 2026-12-12. الـ repos دي بتتغير، فلو سطر مشتغلش افتح الـ repo وشوف آخر طريقة.

## قبل ما تبدأ

| النوع | يعني إيه | بيتسطّب إزاي |
|---|---|---|
| plugin | حزمة جاهزة لـ Claude Code | الأسطر اللي بتبدأ بـ `/plugin` بتكتبها **جوه** Claude Code. الأسطر اللي بتبدأ بـ `claude plugin` بتكتبها في الـ terminal |
| skill | ملف تعليمات بيعلّم Claude شغلانة | `npx skills add ...` في الـ terminal (محتاج Node.js)، أو `git clone` و installer |
| MCP | بيوصّل Claude بخدمة برّه (موقع، API، app) | `claude mcp add ...` في الـ terminal. بعدها اكتب `/mcp` جوه Claude Code تتأكد إنه اشتغل |
| app | برنامج أو موقع لوحده بيشتغل مع Claude | الخطوات مكتوبة جنبه |

- اللي هتحتاجه: [Claude Code](https://docs.claude.com/en/docs/claude-code)، و Node.js. بعض الأدوات محتاجة كمان Python أو [uv](https://docs.astral.sh/uv/).
- أي حاجة مكتوبة بحروف كبيرة زي `YOUR_KEY` أو `YOUR_PROJECT_ID` غيّرها بالقيمة بتاعتك.
- **متسطّبش كله مرة واحدة.** كل أداة بتاخد مساحة من الـ context. نزّل فريق واحد تحتاجه، وجرّبه.
- الـ keys والـ tokens بتاعتك متكتبهاش في أي مكان عام، ومتبعتهاش لحد.
- دي أدوات open source من ناس تانية. اقرا الـ repo قبل ما تسطّب، خصوصًا الأسطر اللي فيها `curl ... | bash` أو `./install.sh`.

## الفرق

- [1. فريق الـDesign](#team-1)
- [2. فريق الـResearch](#team-2)
- [3. فريق الـOffice](#team-3)
- [4. فريق الـSEO](#team-4)
- [5. فريق الـMarketing](#team-5)
- [6. فريق الـAds](#team-6)
- [7. فريق الـSocial Media](#team-7)
- [8. فريق الـAutomation](#team-8)
- [9. فريق الـGrowth](#team-9)
- [10. فريق الـExperts](#team-10)

<a id="team-1"></a>

## 1. فريق الـDesign

**بيخلّي شغلك شكله حلو.** مفيش صفحات تانية باين عليها إنها «معمولة بالـAI».

### 1. UI UX Pro Max (App Designer)

عين محترفة للـapps والمواقع. النوع: plugin. الـ repo: [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

```bash
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

### 2. Taste (Art Director)

بيمنع الشكل الـgeneric بتاع الـAI. النوع: plugin. الـ repo: [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)

```bash
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```

### 3. Impeccable (Design Critic)

بيلقط الـAI slop ويصلّحه. النوع: plugin. الـ repo: [pbakaus/impeccable](https://github.com/pbakaus/impeccable)

```bash
/plugin marketplace add pbakaus/impeccable
/plugin
```

> بعد السطر التاني افتح القايمة واختار Impeccable.

### 4. Archify (Architect)

السيستم بتاعك في diagram تدوس عليه. النوع: skill. الـ repo: [tt-a1i/archify](https://github.com/tt-a1i/archify)

```bash
npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent claude-code --global --copy --yes
```

### 5. Understand Anything (Teacher)

أي codebase في خريطة تفهمها بعينك. النوع: plugin. الـ repo: [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)

```bash
/plugin marketplace add Egonex-AI/Understand-Anything
/plugin install understand-anything
```

> الـ project اتنقل لـ Egonex-AI/Understand-Anything.

### 6. Diagram Design (Diagram Pro)

diagrams شيك، مش Mermaid مكلكع. النوع: plugin. الـ repo: [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)

```bash
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
```

<a id="team-2"></a>

## 2. فريق الـResearch

**بيجيبلك الإجابة.** بيقرا الويب وملفاتك والـtrends بدالك.

### 7. Agent Reach (Scout)

بيقرا X و Reddit و YouTube. النوع: skill. الـ repo: [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)

اكتب لـ Claude Code:

```text
Install Agent Reach for me: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md
```

> انسخ الجملة دي لـ Claude Code وهو يسطّبه. متسطّبش package اسمها agent-reach من PyPI، دي مش بتاعته (الـ README بيحذّر من كده).

### 8. Last 30 Days (Trend Spotter)

الناس قالت إيه الشهر ده. النوع: plugin. الـ repo: [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)

```bash
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days
```

### 9. Graphify (Librarian)

ملفاتك في خريطة وتسألها. النوع: skill. الـ repo: [safishamsi/graphify](https://github.com/safishamsi/graphify)

```bash
pip install graphifyy
graphify install
```

> اسم الـ package فيه حرفين y. بعدها اكتب في Claude Code: /graphify .

### 10. Firecrawl (Web Scraper)

أي موقع يتحوّل لـdata نضيفة. النوع: MCP. الـ repo: [firecrawl/firecrawl-mcp-server](https://github.com/firecrawl/firecrawl-mcp-server)

```bash
claude mcp add firecrawl -e FIRECRAWL_API_KEY=fc-YOUR_KEY -- npx -y firecrawl-mcp
```

> محتاج API key من firecrawl.dev.

### 11. Exa (Searcher)

بحث على الويب معمول للـAI. النوع: plugin. الـ repo: [exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server)

```bash
claude plugin install exa@claude-plugins-official
```

> محتاج API key من exa.ai.

### 12. Context7 (Docs Expert)

docs محدّثة لأي library. النوع: MCP. الـ repo: [upstash/context7](https://github.com/upstash/context7)

```bash
npx ctx7 setup --claude
```

> بيعمل login ويجهّز كل حاجة لوحده.

<a id="team-3"></a>

## 3. فريق الـOffice

**بيخلّي Claude صاحي.** ملفات حقيقية، memory حقيقية، ورسايل أقل على الفاضي.

### 13. Superpowers (Planner)

بيخطط ويعمل tests قبل ما يكتب code. النوع: plugin. الـ repo: [obra/superpowers](https://github.com/obra/superpowers)

```bash
/plugin install superpowers@claude-plugins-official
```

### 14. Ponytail (Senior Dev)

code أقل، ونفس النتيجة. النوع: plugin. الـ repo: [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)

```bash
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

### 15. Skills by Anthropic (File Maker)

Word و Excel و PDF و slides بجد. النوع: plugin. الـ repo: [anthropics/skills](https://github.com/anthropics/skills)

```bash
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
```

> document-skills فيها Word و Excel و PowerPoint و PDF.

### 16. Caveman (Saver)

ردود قصيرة، فالـlimit يكفّي أكتر. النوع: plugin. الـ repo: [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)

```bash
/plugin marketplace add JuliusBrussee/caveman
/plugin install caveman@caveman
```

### 17. Claude-Mem (Memory)

فاكر آخر session ليك. النوع: plugin. الـ repo: [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)

```bash
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
```

> متسطّبهوش بـ npm install، ده بينزّل الـ library بس من غير الـ plugin.

### 18. Google Workspace (Assistant)

Gmail و Calendar و Drive و Docs. النوع: MCP. الـ repo: [taylorwilsdon/google_workspace_mcp](https://github.com/taylorwilsdon/google_workspace_mcp)

```bash
claude mcp add google-workspace -e GOOGLE_OAUTH_CLIENT_ID=YOUR_ID -e GOOGLE_OAUTH_CLIENT_SECRET=YOUR_SECRET -- uvx workspace-mcp --tool-tier core
```

> محتاج uv، و OAuth client من Google Cloud. الـ README فيه prompt تديه لـ Claude Code يعمل الـ setup معاك.

<a id="team-4"></a>

## 4. فريق الـSEO

**بيخلّي الناس تلاقيك.** على Google، وفي إجابات ChatGPT و Perplexity.

### 19. Claude SEO (SEO Auditor)

audit كامل للموقع في دقايق. النوع: plugin. الـ repo: [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)

```bash
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo
```

### 20. Claude Blog (Blog Writer)

مقالات بتطلع في البحث، متقيّمة قبل النشر. النوع: plugin. الـ repo: [AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog)

```bash
/plugin marketplace add AgriciDaniel/claude-blog
/plugin install claude-blog@agricidaniel-blog
```

### 21. GEO-SEO (AI Search)

ChatGPT و Perplexity يذكروك كمصدر. النوع: skill. الـ repo: [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude)

```bash
git clone https://github.com/zubair-trabzada/geo-seo-claude.git
cd geo-seo-claude && ./install.sh
```

### 22. Open SEO (Rank Tracker)

Search Console و GA4 والـranks. النوع: plugin. الـ repo: [Ryze-AI-Adgent/open-seo-mcp-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-skills)

```bash
claude plugin marketplace add Ryze-AI-Adgent/ryze-open-seo-mcp-claude-skills
claude plugin install open-seo-mcp-skills@ryze-open-seo
```

### 23. Search Console MCP (Data Reader)

داتا البحث الحقيقية بتاعتك من Google. النوع: MCP. الـ repo: [AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc)

```bash
claude mcp add gsc -e GSC_OAUTH_CLIENT_SECRETS_FILE=/full/path/client_secrets.json -- uvx mcp-search-console
```

> محتاج uv و Python 3.11 أو أحدث، وملف OAuth من Google Cloud.

### 24. DataForSEO (SERP Data)

keywords ومنافسين live. النوع: MCP. الـ repo: [dataforseo/mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript)

```bash
claude mcp add dataforseo -e DATAFORSEO_LOGIN=YOUR_LOGIN -e DATAFORSEO_PASSWORD=YOUR_PASSWORD -- npx -y dataforseo-mcp-server@latest
```

> محتاج account على DataForSEO (خدمة بفلوس).

<a id="team-5"></a>

## 5. فريق الـMarketing

**بيبيع شغلك.** copy وإيميلات و funnels بصوت بني آدم.

### 25. Marketing Skills (CMO)

CRO و copy و growth في pack واحد. النوع: skill. الـ repo: [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

```bash
npx skills add coreyhaines31/marketingskills -a claude-code
```

### 26. Humanizer (Editor)

بيشيل ريحة الـAI من الكتابة. النوع: plugin. الـ repo: [blader/humanizer](https://github.com/blader/humanizer)

```bash
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

### 27. AI Marketing (Marketer)

audits و strategy و campaigns. النوع: skill. الـ repo: [zubair-trabzada/ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude)

```bash
git clone https://github.com/zubair-trabzada/ai-marketing-claude.git
cd ai-marketing-claude && ./install.sh
```

> بعدها جرّب: /market audit وبعدها لينك موقعك.

### 28. AI Marketing Skills (Growth Lead)

playbook وكالة كاملة في skills. النوع: skill. الـ repo: [ericosiu/ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills)

```bash
npx skills add ericosiu/ai-marketing-skills -a claude-code
```

### 29. Resend (Email Sender)

بيبعت إيميلات من Claude على طول. النوع: MCP. الـ repo: [resend/mcp-send-email](https://github.com/resend/mcp-send-email)

```bash
claude mcp add --transport http resend https://mcp.resend.com/mcp
```

> محتاج account على resend.com.

### 30. PostHog (Analyst)

product analytics بكلام بسيط. النوع: MCP. الـ repo: [PostHog/mcp](https://github.com/PostHog/mcp)

```bash
npx @posthog/wizard@latest mcp add
```

> بيسألك تختار Claude Code. محتاج account على PostHog.

<a id="team-6"></a>

## 6. فريق الـAds

**بيشتري الانتباه.** بيعمل audit لكل account ويلاقي الفلوس اللي بتضيع.

### 31. Claude Ads (PPC Auditor)

كل ad account في command واحد. النوع: plugin. الـ repo: [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads)

```bash
/plugin install paid-ads --marketplace agricidaniel/claude-ads
```

### 32. Meta Ads MCP (Media Buyer)

بيشغّل إعلانات Facebook و Instagram. النوع: MCP. الـ repo: [pipeboard-co/meta-ads-mcp](https://github.com/pipeboard-co/meta-ads-mcp)

```bash
claude mcp add --transport http meta-ads https://meta-ads.mcp.pipeboard.co/
```

> بيطلب منك login على pipeboard.co. فيه free plan وبعدين بفلوس.

### 33. Google Ads MCP (Search Ads)

الـconnector الرسمي لـGoogle Ads. النوع: MCP. الـ repo: [googleads/google-ads-mcp](https://github.com/googleads/google-ads-mcp)

```bash
claude mcp add google-ads -e GOOGLE_APPLICATION_CREDENTIALS=/full/path/credentials.json -e GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID -- pipx run --spec git+https://github.com/googleads/google-ads-mcp.git google-ads-mcp
```

> محتاج pipx، و Google Cloud project، وصلاحية على Google Ads API.

### 34. Facebook Ads MCP (Ad Analyst)

بيقرا الـcampaigns ويلاقي الهدر. النوع: MCP. الـ repo: [gomarble-ai/facebook-ads-mcp-server](https://github.com/gomarble-ai/facebook-ads-mcp-server)

```bash
git clone https://github.com/gomarble-ai/facebook-ads-mcp-server.git
cd facebook-ads-mcp-server && pip install -r requirements.txt
claude mcp add facebook-ads -- python3 "$PWD/server.py" --fb-token YOUR_META_ACCESS_TOKEN
```

> محتاج Meta access token. متشاركوش مع حد.

### 35. Ads Audit (Health Check)

بيدّي score لكل ad account. النوع: skill. الـ repo: [tapanshah/ads-audit-claude](https://github.com/tapanshah/ads-audit-claude)

```bash
curl -fsSL https://raw.githubusercontent.com/AgriciDaniel/claude-ads/main/install.sh | bash
```

> الـ repo ده نسخة من Claude Ads (رقم 1 في الفريق ده)، والـ installer بتاعه بيسطّب Claude Ads نفسه. لو سطّبت Claude Ads مش محتاجه.

### 36. Google Analytics MCP (Tracker)

داتا GA4 جوّه Claude على طول. النوع: MCP. الـ repo: [googleanalytics/google-analytics-mcp](https://github.com/googleanalytics/google-analytics-mcp)

```bash
claude mcp add analytics-mcp --scope user -e GOOGLE_APPLICATION_CREDENTIALS=/full/path/credentials.json -e GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID -- pipx run analytics-mcp
```

> محتاج pipx و Google Cloud project فيه Analytics API.

<a id="team-7"></a>

## 7. فريق الـSocial Media

**موجود كل يوم.** فيديوهات و hooks وبوستات. مش أفكار وبس.

### 37. Social Media Skills (Creator)

الـskills اللي ورا 415k follower. النوع: plugin. الـ repo: [charlie947/social-media-skills](https://github.com/charlie947/social-media-skills)

```bash
/plugin marketplace add charlie947/social-media-skills
/plugin install social-media-skills
```

### 38. HyperFrames (Video Editor)

تدّيله HTML، يطلّعلك فيديو جاهز. النوع: plugin. الـ repo: [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

### 39. Remotion (Motion)

اعمل فيديوهات بالـcode. النوع: skill. الـ repo: [remotion-dev/remotion](https://github.com/remotion-dev/remotion)

```bash
npx create-video@latest
npx skills add remotion-dev/skills
```

> السطر الأول بيعمل project فيديو جديد. التاني بيعلّم Claude يكتب Remotion صح (الـ skills في remotion-dev/skills).

### 40. Postiz (Scheduler)

بيعمل schedule للبوستات في كل حتة. النوع: app. الـ repo: [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app)

اعمل account على postiz.com واربط حساباتك. خد الـ MCP URL من postiz.com/mcp، وبعدين:

```bash
claude mcp add --transport http postiz YOUR_POSTIZ_MCP_URL
```

> Postiz open source، وممكن تشغّله على السيرفر بتاعك بدل الـ cloud.

### 41. Viral Content (Hook Writer)

hooks من 200k فيديو viral. النوع: skill. الـ repo: [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills)

```bash
npx skills add vyralcontent/content-skills --skill viral-tiktok-content
```

> فيه skills تانية في نفس الـ repo، غيّر الاسم بعد --skill.

### 42. ElevenLabs (Voice)

voiceover بأي صوت. النوع: MCP. الـ repo: [elevenlabs/elevenlabs-mcp](https://github.com/elevenlabs/elevenlabs-mcp)

```bash
claude mcp add elevenlabs -e ELEVENLABS_API_KEY=YOUR_KEY -- uvx elevenlabs-mcp
```

> محتاج uv و API key من elevenlabs.io. كل صوت بيتعمل بيتحسب من الـ credits بتاعتك.

<a id="team-8"></a>

## 8. فريق الـAutomation

**بيعمل الشغل الممل.** بيوصّل الـapps بتاعتك ويشغّل الـworkflows بدالك.

### 43. n8n MCP (Builder)

Claude يبني الـn8n workflows بتاعتك. النوع: MCP. الـ repo: [czlonkowski/n8n-mcp](https://github.com/czlonkowski/n8n-mcp)

```bash
claude mcp add n8n-mcp -e MCP_MODE=stdio -e LOG_LEVEL=error -e DISABLE_CONSOLE_OUTPUT=true -e N8N_API_URL=https://your-n8n-instance.com -e N8N_API_KEY=YOUR_KEY -- npx n8n-mcp
```

> من غير سطري N8N_API_URL و N8N_API_KEY بيشتغل للـ docs بس.

### 44. n8n Skills (Engineer)

n8n workflows نضيفة كل مرة. النوع: plugin. الـ repo: [czlonkowski/n8n-skills](https://github.com/czlonkowski/n8n-skills)

```bash
/plugin marketplace add czlonkowski/n8n-skills
/plugin
```

> بعد السطر التاني اختار n8n-skills من القايمة.

### 45. Composio (Integrator)

مئات الـapps في connection واحد. النوع: app. الـ repo: [ComposioHQ/composio](https://github.com/ComposioHQ/composio)

```bash
curl -fsSL https://composio.dev/install | sh
composio login
```

> افتح terminal جديد بعد التسطيب. بيوصّل Claude بأكتر من 1000 app.

### 46. Browser Use (Clicker)

الـAI يستخدم أي موقع. النوع: skill. الـ repo: [browser-use/browser-use](https://github.com/browser-use/browser-use)

```bash
uv tool install browser-use
browser-use skill install
```

> محتاج uv.

### 47. Activepieces (Operator)

automations open-source بالـMCP. النوع: app. الـ repo: [activepieces/activepieces](https://github.com/activepieces/activepieces)

Activepieces زي Zapier بس open source. اعمل account على cloud.activepieces.com (أو شغّله على السيرفر بتاعك)، وكل الـ pieces بتاعته متاحة كـ MCP من الـ dashboard.

### 48. Playwright MCP (QA Tester)

بيفتح موقعك ويعمله test. النوع: MCP. الـ repo: [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

<a id="team-9"></a>

## 9. فريق الـGrowth

**بيحوّل الشغل لفلوس.** offers ومبيعات وعملاء وفلوس في مكان واحد.

### 49. Knowledge Work (Dept Heads)

plugins للمبيعات والـfinance والـsupport. النوع: plugin. الـ repo: [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)

```bash
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install sales@knowledge-work-plugins
```

> sales مثال. فيه plugins تانية في نفس الـ marketplace.

### 50. Stripe (CFO)

payments و invoices و revenue. النوع: plugin. الـ repo: [stripe/agent-toolkit](https://github.com/stripe/agent-toolkit)

```bash
claude plugin install stripe@claude-plugins-official
```

### 51. Hormozi Audit (Business Auditor)

audit لبيزنسك بطريقة Hormozi. النوع: skill. الـ repo: [viclaranja/hormozi-ai-skill](https://github.com/viclaranja/hormozi-ai-skill)

```bash
git clone https://github.com/viclaranja/hormozi-ai-skill.git
cd hormozi-ai-skill && ./install.sh
```

### 52. Wondel Skills (Sales Coach)

playbooks للبيع والإقناع. النوع: plugin. الـ repo: [wondelai/skills](https://github.com/wondelai/skills)

```bash
/plugin marketplace add wondelai/skills
/plugin install marketing-cro@wondelai-skills
```

> marketing-cro مثال. فيه كمان product-strategy و ux-design و sales-influence.

### 53. Twenty (Open CRM)

CRM open-source يسوقه Claude. النوع: skill. الـ repo: [twentyhq/twenty](https://github.com/twentyhq/twenty)

```bash
npx skills add https://github.com/twentyhq/twenty/tree/agent-skills
```

> Twenty هو CRM open source. الـ skills دي بتخلّي Claude يبني عليه.

### 54. Shopify (Store Manager)

ابني متجرك وشغّله. النوع: plugin. الـ repo: [Shopify/shopify-ai-toolkit](https://github.com/Shopify/shopify-ai-toolkit)

```bash
claude plugin install shopify-ai-toolkit@claude-plugins-official
```

> الـ repo القديم Shopify/dev-mcp مبقاش موجود. ده البديل الرسمي من Shopify. خد بالك: الـ README بيقول إنه بيبعت بيانات استخدام لـ Shopify، فيها آخر prompt كتبته.

<a id="team-10"></a>

## 10. فريق الـExperts

**بيفكّر فيها كويس.** مجلس مستشارين لكل قرار كبير.

### 55. LLM Council (Board)

كذا AI يتناقشوا، وقرار واحد. النوع: app. الـ repo: [karpathy/llm-council](https://github.com/karpathy/llm-council)

```bash
git clone https://github.com/karpathy/llm-council.git
cd llm-council && uv sync && (cd frontend && npm install)
./start.sh
```

> ده web app مش جوه Claude. محتاج OPENROUTER_API_KEY في ملف .env، وبيفتح على http://localhost:5173. لو عايز الفكرة جوه Claude استخدم رقم 2.

### 56. Council Skill (Advisors)

5 مستشارين ورئيس مجلس. النوع: skill. الـ repo: [aiwithremy/claude-skills-llm-council](https://github.com/aiwithremy/claude-skills-llm-council)

اكتب لـ Claude Code:

```text
Please install this Claude skill for me. The SKILL.md file lives in this GitHub repo: https://github.com/aiwithremy/claude-skills-llm-council
```

> انسخ الجملة دي لـ Claude. بعدها قول: council this.

### 57. Hormozi Skills (Offer Builder)

Grand slam offers و hooks. النوع: plugin. الـ repo: [alexsmedile/hormozi-skills](https://github.com/alexsmedile/hormozi-skills)

```bash
/plugin marketplace add alexsmedile/hormozi-skills
/plugin install hormozi-skills@hormozi-skills
```

### 58. Cold Outreach (SDR)

pitches بأسلوب Hormozi. النوع: skill. الـ repo: [rediumvex/hormozi-sales-cold-outreach-claude](https://github.com/rediumvex/hormozi-sales-cold-outreach-claude)

```bash
cd ~/.claude/skills && git clone https://github.com/rediumvex/hormozi-sales-cold-outreach-claude.git
cd hormozi-sales-cold-outreach-claude && mv alex-hormozi-pitch alex-hormozi-from-zero cold-outreach-board ~/.claude/skills/
```

### 59. The Agency (Agency)

وكالة كاملة من AI specialists. النوع: skill. الـ repo: [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)

```bash
git clone https://github.com/msitarzewski/agency-agents.git
cd agency-agents && ./scripts/install.sh --tool claude-code
```

### 60. 100+ Subagents (Specialists)

expert لكل شغلانة. النوع: plugin. الـ repo: [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents)

```bash
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents
claude plugin install voltagent-lang
```

> voltagent-lang مثال. فيه مجموعات تانية زي voltagent-infra.

## لو حاجة مشتغلتش

- **`/plugin` مش موجود:** حدّث Claude Code لآخر version.
- **`npx` أو `uvx` مش موجود:** سطّب [Node.js](https://nodejs.org) أو [uv](https://docs.astral.sh/uv/).
- **الـ MCP مش ظاهر:** اقفل Claude Code وافتحه تاني، واكتب `/mcp`.
- **سطر اتغيّر:** افتح لينك الـ repo اللي جنب الأداة، وشوف قسم Install في الـ README.

---

تابعني عشان كل يوم هديك أداة جديدة تشغّلها على Claude 👈 [@mnabilai66](https://www.instagram.com/mnabilai66)
