import type { UiLocale } from "@/config/languages";

export type Dictionary = typeof en;

const en = {
  nav: {
    product: "Product",
    pricing: "Pricing",
    login: "Sign in",
    demo: "Open demo workspace",
    start: "Start growing",
    privacy: "Privacy",
    terms: "Terms",
  },
  hero: {
    eyebrow: "100% automated SEO & GEO",
    title: "Get customers from Google and AI search. Automatically.",
    subtitle:
      "RankForge researches keywords, writes publication-ready articles, and publishes them on a calendar you control. Built for Google Search and for Gemini, Perplexity, AI Overviews, and ChatGPT Search.",
    primary: "Open the live workspace",
    secondary: "See pricing",
    trust: "Built for operators who publish every week without hiring a content team.",
  },
  ticker: {
    clicks: "organic clicks",
    citations: "AI citations",
    published: "article published",
    ranking: "moved to page 1",
  },
  analyze: {
    title: "Analyze your domain",
    subtitle: "Paste a URL. RankForge estimates keyword gaps, GEO citation potential, and a 90-day publishing plan.",
    placeholder: "https://yourcompany.com",
    cta: "Run instant preview",
    running: "Analyzing…",
  },
  pricing: {
    title: "One plan. Everything included.",
    subtitle: "Monthly or annual. Cancel anytime. 7-day money-back and a 90-day results guarantee.",
    monthly: "Monthly",
    annual: "Annual",
    billedAnnual: "billed annually",
    save: "Save",
    cta: "Start Growth",
    demoNote: "Stripe is not configured yet — checkout runs in Demo Upgrade mode.",
    guarantee: "90-day results guarantee",
    moneyBack: "7-day money-back",
  },
  app: {
    overview: "Dashboard",
    dna: "Blog DNA",
    keywords: "Keywords",
    articles: "Articles",
    calendar: "Calendar",
    analytics: "Analytics",
    cms: "Publishing",
    billing: "Billing",
    settings: "Settings",
    signOut: "Sign out",
    generate: "Generate next article",
    publish: "Publish now",
  },
  cookies: {
    title: "Cookie preferences",
    body: "We use essential cookies to run RankForge. Optional analytics cookies help us improve the product. You can change this anytime.",
    accept: "Accept all",
    essential: "Essential only",
    save: "Save preferences",
  },
  footer: {
    rights: "All rights reserved.",
    guarantee: "See results in 90 days, or we keep publishing until you do.",
  },
  faq: {
    title: "Questions, answered.",
  },
};

const es: Dictionary = {
  nav: { product: "Producto", pricing: "Precios", login: "Entrar", demo: "Abrir espacio demo", start: "Empezar", privacy: "Privacidad", terms: "Términos" },
  hero: {
    eyebrow: "SEO y GEO 100% automatizado",
    title: "Consigue clientes desde Google y la búsqueda con IA. En automático.",
    subtitle: "RankForge investiga palabras clave, escribe artículos listos para publicar y los programa en un calendario que tú controlas.",
    primary: "Abrir el espacio en vivo",
    secondary: "Ver precios",
    trust: "Pensado para equipos que publican cada semana sin contratar una redacción.",
  },
  ticker: { clicks: "clics orgánicos", citations: "citas de IA", published: "artículo publicado", ranking: "subió a la página 1" },
  analyze: { title: "Analiza tu dominio", subtitle: "Pega una URL. RankForge estima huecos de keywords, potencial GEO y un plan de 90 días.", placeholder: "https://tuempresa.com", cta: "Vista previa", running: "Analizando…" },
  pricing: { title: "Un plan. Todo incluido.", subtitle: "Mensual o anual. Cancela cuando quieras. Reembolso de 7 días y garantía de 90 días.", monthly: "Mensual", annual: "Anual", billedAnnual: "facturado al año", save: "Ahorra", cta: "Empezar Growth", demoNote: "Stripe aún no está configurado: el checkout funciona en modo Demo.", guarantee: "Garantía de resultados a 90 días", moneyBack: "Reembolso de 7 días" },
  app: { overview: "Panel", dna: "ADN del blog", keywords: "Keywords", articles: "Artículos", calendar: "Calendario", analytics: "Analítica", cms: "Publicación", billing: "Facturación", settings: "Ajustes", signOut: "Salir", generate: "Generar siguiente artículo", publish: "Publicar ahora" },
  cookies: { title: "Preferencias de cookies", body: "Usamos cookies esenciales para operar RankForge. Las analíticas opcionales nos ayudan a mejorar.", accept: "Aceptar todo", essential: "Solo esenciales", save: "Guardar" },
  footer: { rights: "Todos los derechos reservados.", guarantee: "Resultados en 90 días, o seguimos publicando hasta conseguirlos." },
  faq: { title: "Preguntas, respondidas." },
};

const fr: Dictionary = {
  nav: { product: "Produit", pricing: "Tarifs", login: "Connexion", demo: "Ouvrir l'espace démo", start: "Commencer", privacy: "Confidentialité", terms: "Conditions" },
  hero: {
    eyebrow: "SEO et GEO 100 % automatisés",
    title: "Gagnez des clients via Google et la recherche IA. Automatiquement.",
    subtitle: "RankForge recherche les mots-clés, rédige des articles prêts à publier et les planifie sur un calendrier que vous contrôlez.",
    primary: "Ouvrir l'espace live",
    secondary: "Voir les tarifs",
    trust: "Conçu pour les équipes qui publient chaque semaine sans recruter une rédaction.",
  },
  ticker: { clicks: "clics organiques", citations: "citations IA", published: "article publié", ranking: "passé en page 1" },
  analyze: { title: "Analysez votre domaine", subtitle: "Collez une URL. RankForge estime les écarts de mots-clés, le potentiel GEO et un plan de 90 jours.", placeholder: "https://votreentreprise.com", cta: "Aperçu instantané", running: "Analyse…" },
  pricing: { title: "Une offre. Tout inclus.", subtitle: "Mensuel ou annuel. Résiliez à tout moment. Remboursement 7 jours et garantie 90 jours.", monthly: "Mensuel", annual: "Annuel", billedAnnual: "facturé à l'année", save: "Économisez", cta: "Démarrer Growth", demoNote: "Stripe n'est pas encore configuré — le paiement passe en mode Démo.", guarantee: "Garantie de résultats 90 jours", moneyBack: "Remboursement 7 jours" },
  app: { overview: "Tableau de bord", dna: "ADN du blog", keywords: "Mots-clés", articles: "Articles", calendar: "Calendrier", analytics: "Analytique", cms: "Publication", billing: "Facturation", settings: "Réglages", signOut: "Déconnexion", generate: "Générer l'article suivant", publish: "Publier maintenant" },
  cookies: { title: "Préférences cookies", body: "Nous utilisons des cookies essentiels. Les cookies d'analyse optionnels nous aident à améliorer le produit.", accept: "Tout accepter", essential: "Essentiels uniquement", save: "Enregistrer" },
  footer: { rights: "Tous droits réservés.", guarantee: "Des résultats en 90 jours, ou nous continuons à publier jusqu'à ce qu'ils arrivent." },
  faq: { title: "Questions, réponses." },
};

const de: Dictionary = {
  nav: { product: "Produkt", pricing: "Preise", login: "Anmelden", demo: "Demo-Workspace öffnen", start: "Starten", privacy: "Datenschutz", terms: "AGB" },
  hero: {
    eyebrow: "100 % automatisiertes SEO & GEO",
    title: "Kunden über Google und KI-Suche gewinnen. Automatisch.",
    subtitle: "RankForge recherchiert Keywords, schreibt veröffentlichungsreife Artikel und plant sie in einem Kalender, den Sie steuern.",
    primary: "Live-Workspace öffnen",
    secondary: "Preise ansehen",
    trust: "Für Teams, die jede Woche publizieren, ohne ein Content-Team aufzubauen.",
  },
  ticker: { clicks: "organische Klicks", citations: "KI-Zitationen", published: "Artikel veröffentlicht", ranking: "auf Seite 1" },
  analyze: { title: "Domain analysieren", subtitle: "URL einfügen. RankForge schätzt Keyword-Lücken, GEO-Potenzial und einen 90-Tage-Plan.", placeholder: "https://ihreFirma.de", cta: "Sofortvorschau", running: "Analyse…" },
  pricing: { title: "Ein Plan. Alles inklusive.", subtitle: "Monatlich oder jährlich. Jederzeit kündbar. 7 Tage Geld-zurück und 90-Tage-Garantie.", monthly: "Monatlich", annual: "Jährlich", billedAnnual: "jährlich abgerechnet", save: "Sparen", cta: "Growth starten", demoNote: "Stripe ist noch nicht konfiguriert — Checkout läuft im Demo-Modus.", guarantee: "90-Tage-Ergebnisgarantie", moneyBack: "7 Tage Geld-zurück" },
  app: { overview: "Dashboard", dna: "Blog-DNA", keywords: "Keywords", articles: "Artikel", calendar: "Kalender", analytics: "Analysen", cms: "Publishing", billing: "Abrechnung", settings: "Einstellungen", signOut: "Abmelden", generate: "Nächsten Artikel erzeugen", publish: "Jetzt veröffentlichen" },
  cookies: { title: "Cookie-Einstellungen", body: "Wir nutzen essenzielle Cookies. Optionale Analyse-Cookies helfen uns, das Produkt zu verbessern.", accept: "Alle akzeptieren", essential: "Nur essenzielle", save: "Speichern" },
  footer: { rights: "Alle Rechte vorbehalten.", guarantee: "Ergebnisse in 90 Tagen — oder wir publizieren weiter, bis sie da sind." },
  faq: { title: "Fragen, beantwortet." },
};

const ja: Dictionary = {
  nav: { product: "プロダクト", pricing: "料金", login: "ログイン", demo: "デモを開く", start: "はじめる", privacy: "プライバシー", terms: "利用規約" },
  hero: {
    eyebrow: "完全自動の SEO & GEO",
    title: "Google と AI 検索から顧客を獲得。自動で。",
    subtitle: "RankForge はキーワード調査、公開可能な記事執筆、カレンダー配信までを自動化します。",
    primary: "ライブワークスペースを開く",
    secondary: "料金を見る",
    trust: "編集チームを増やさずに毎週公開したい運用者のための設計です。",
  },
  ticker: { clicks: "オーガニッククリック", citations: "AI引用", published: "記事を公開", ranking: "1ページ目へ" },
  analyze: { title: "ドメインを分析", subtitle: "URL を貼るだけで、キーワードギャップ、GEO 引用可能性、90日計画を提示します。", placeholder: "https://yourcompany.com", cta: "すぐにプレビュー", running: "分析中…" },
  pricing: { title: "ひとつのプラン。すべて込み。", subtitle: "月額または年額。いつでも解約可能。7日間返金と90日成果保証。", monthly: "月額", annual: "年額", billedAnnual: "年一括", save: "お得", cta: "Growth を開始", demoNote: "Stripe 未設定のため、チェックアウトはデモアップグレードで動作します。", guarantee: "90日成果保証", moneyBack: "7日間返金" },
  app: { overview: "ダッシュボード", dna: "ブログDNA", keywords: "キーワード", articles: "記事", calendar: "カレンダー", analytics: "分析", cms: "公開", billing: "請求", settings: "設定", signOut: "ログアウト", generate: "次の記事を生成", publish: "今すぐ公開" },
  cookies: { title: "Cookie 設定", body: "必須 Cookie で RankForge を動作させます。任意の分析 Cookie は改善に使います。", accept: "すべて許可", essential: "必須のみ", save: "保存" },
  footer: { rights: "無断転載を禁じます。", guarantee: "90日で成果が出なければ、出るまで公開を続けます。" },
  faq: { title: "よくある質問" },
};

const zh: Dictionary = {
  nav: { product: "产品", pricing: "定价", login: "登录", demo: "打开演示工作区", start: "开始增长", privacy: "隐私", terms: "条款" },
  hero: {
    eyebrow: "全自动 SEO 与 GEO",
    title: "从 Google 与 AI 搜索自动获取客户。",
    subtitle: "RankForge 研究关键词、撰写可发布文章，并按你掌控的日历自动发布。",
    primary: "打开实时工作区",
    secondary: "查看定价",
    trust: "为每周稳定发布、却不想扩张内容团队的运营者而建。",
  },
  ticker: { clicks: "自然点击", citations: "AI 引用", published: "文章已发布", ranking: "进入首页" },
  analyze: { title: "分析你的域名", subtitle: "粘贴网址。RankForge 会估算关键词缺口、GEO 引用潜力与 90 天计划。", placeholder: "https://yourcompany.com", cta: "立即预览", running: "分析中…" },
  pricing: { title: "一个方案，全部包含。", subtitle: "月付或年付。随时取消。7 天退款与 90 天效果保证。", monthly: "月付", annual: "年付", billedAnnual: "按年计费", save: "节省", cta: "开始 Growth", demoNote: "尚未配置 Stripe，结账将以演示升级模式运行。", guarantee: "90 天效果保证", moneyBack: "7 天退款" },
  app: { overview: "工作台", dna: "博客基因", keywords: "关键词", articles: "文章", calendar: "日历", analytics: "分析", cms: "发布", billing: "账单", settings: "设置", signOut: "退出", generate: "生成下一篇", publish: "立即发布" },
  cookies: { title: "Cookie 偏好", body: "我们使用必要 Cookie 运行 RankForge。可选分析 Cookie 用于改进产品。", accept: "全部接受", essential: "仅必要", save: "保存偏好" },
  footer: { rights: "保留所有权利。", guarantee: "90 天内看到效果，否则我们持续发布直到达成。" },
  faq: { title: "问题解答" },
};

export const dictionaries: Record<UiLocale, Dictionary> = { en, es, fr, de, ja, zh };

export function getDictionary(locale: string | undefined | null): Dictionary {
  if (locale && locale in dictionaries) return dictionaries[locale as UiLocale];
  return dictionaries.en;
}
