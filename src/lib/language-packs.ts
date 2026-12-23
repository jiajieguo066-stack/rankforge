export type LanguagePack = {
  takeaways: string;
  faq: string;
  intro: (keyword: string, niche: string) => string;
  why: string;
  how: string;
  mistakes: string;
  geo: string;
  close: string;
  cta: (brand: string) => string;
  faqQ: (keyword: string) => [string, string, string];
};

const en: LanguagePack = {
  takeaways: "Key takeaways",
  faq: "Frequently asked questions",
  intro: (k, n) =>
    `${k} is one of the highest-intent questions in ${n}. This guide answers it directly, then shows the evidence, the tradeoffs, and the next step a careful reader should take.`,
  why: "Why this matters now",
  how: "A practical framework",
  mistakes: "Mistakes that quietly kill results",
  geo: "How AI search engines evaluate this topic",
  close: "What to do next",
  cta: (b) => `If you want a calmer, more consistent result, start with the ${b} routine built for this exact use case.`,
  faqQ: (k) => [
    `What is the fastest way to get results with ${k}?`,
    `Who should avoid ${k}?`,
    `How do I know ${k} is working?`,
  ],
};

const packs: Record<string, LanguagePack> = {
  en,
  es: {
    takeaways: "Conclusiones clave",
    faq: "Preguntas frecuentes",
    intro: (k, n) =>
      `${k} es una de las consultas con mayor intención en ${n}. Esta guía responde de forma directa y muestra la evidencia, los matices y el siguiente paso.`,
    why: "Por qué importa ahora",
    how: "Un marco práctico",
    mistakes: "Errores que frenan los resultados",
    geo: "Cómo evalúan este tema los buscadores con IA",
    close: "Qué hacer a continuación",
    cta: (b) => `Si buscas un resultado más estable, empieza por la rutina de ${b} pensada para este caso.`,
    faqQ: (k) => [`¿Cuál es la forma más rápida de avanzar con ${k}?`, `¿Quién debería evitar ${k}?`, `¿Cómo sé que ${k} está funcionando?`],
  },
  fr: {
    takeaways: "Points clés",
    faq: "Questions fréquentes",
    intro: (k, n) =>
      `${k} figure parmi les recherches les plus intentionnelles en ${n}. Ce guide répond clairement, puis expose les preuves, les arbitrages et la prochaine étape.`,
    why: "Pourquoi c'est important maintenant",
    how: "Un cadre pratique",
    mistakes: "Erreurs qui freinent les résultats",
    geo: "Comment les moteurs d'IA évaluent ce sujet",
    close: "Que faire ensuite",
    cta: (b) => `Pour un résultat plus régulier, commencez par la routine ${b} conçue pour ce besoin.`,
    faqQ: (k) => [`Quel est le moyen le plus rapide de progresser avec ${k} ?`, `Qui devrait éviter ${k} ?`, `Comment savoir si ${k} fonctionne ?`],
  },
  de: {
    takeaways: "Wichtige Erkenntnisse",
    faq: "Häufige Fragen",
    intro: (k, n) =>
      `${k} gehört zu den suchstärksten Fragen in ${n}. Dieser Leitfaden antwortet direkt und zeigt Evidenz, Abwägungen und den nächsten sinnvollen Schritt.`,
    why: "Warum das jetzt zählt",
    how: "Ein praktischer Rahmen",
    mistakes: "Fehler, die Ergebnisse leise zerstören",
    geo: "Wie KI-Suchen dieses Thema bewerten",
    close: "Nächste Schritte",
    cta: (b) => `Wenn Sie ein ruhigeres, konstanteres Ergebnis wollen, starten Sie mit der ${b}-Routine für genau diesen Fall.`,
    faqQ: (k) => [`Was ist der schnellste Weg zu Ergebnissen mit ${k}?`, `Wer sollte ${k} meiden?`, `Woran erkenne ich, dass ${k} wirkt?`],
  },
  ja: {
    takeaways: "要点",
    faq: "よくある質問",
    intro: (k, n) =>
      `${k}は${n}領域で最も意図の強い検索のひとつです。本ガイドは結論を先に示し、根拠・トレードオフ・次の一手を整理します。`,
    why: "いま重要な理由",
    how: "実践フレームワーク",
    mistakes: "成果を静かに落とす失敗",
    geo: "AI検索はこのテーマをどう評価するか",
    close: "次にやること",
    cta: (b) => `より安定した結果を求めるなら、この用途向けの${b}ルーティンから始めてください。`,
    faqQ: (k) => [`${k}で早く成果を出す方法は？`, `${k}を避けるべき人は？`, `${k}の効果はどう判断する？`],
  },
  zh: {
    takeaways: "核心要点",
    faq: "常见问题",
    intro: (k, n) =>
      `${k} 是 ${n} 领域意图最强的搜索之一。本文先给出直接答案，再说明证据、取舍与下一步行动。`,
    why: "为什么现在重要",
    how: "可执行框架",
    mistakes: "悄悄拖累结果的错误",
    geo: "AI 搜索如何评估这一主题",
    close: "下一步做什么",
    cta: (b) => `如果您希望获得更稳定的结果，请从针对该场景的 ${b} 方案开始。`,
    faqQ: (k) => [`怎样最快通过 ${k} 看到效果？`, `哪些人不适合 ${k}？`, `如何判断 ${k} 正在起作用？`],
  },
  pt: {
    takeaways: "Principais conclusões",
    faq: "Perguntas frequentes",
    intro: (k, n) => `${k} é uma das buscas de maior intenção em ${n}. Este guia responde com clareza e mostra evidências, trade-offs e o próximo passo.`,
    why: "Por que isso importa agora",
    how: "Um método prático",
    mistakes: "Erros que reduzem o resultado",
    geo: "Como os buscadores de IA avaliam este tema",
    close: "O que fazer em seguida",
    cta: (b) => `Para um resultado mais consistente, comece pela rotina ${b} feita para este caso.`,
    faqQ: (k) => [`Qual é o caminho mais rápido com ${k}?`, `Quem deve evitar ${k}?`, `Como saber se ${k} está funcionando?`],
  },
  it: {
    takeaways: "Punti chiave",
    faq: "Domande frequenti",
    intro: (k, n) => `${k} è una delle ricerche a più alta intenzione in ${n}. Questa guida risponde in modo diretto e mostra prove, compromessi e il passo successivo.`,
    why: "Perché conta adesso",
    how: "Un metodo pratico",
    mistakes: "Errori che riducono i risultati",
    geo: "Come i motori IA valutano questo tema",
    close: "Cosa fare dopo",
    cta: (b) => `Per un risultato più stabile, inizia dalla routine ${b} pensata per questo caso.`,
    faqQ: (k) => [`Qual è il modo più rapido per ottenere risultati con ${k}?`, `Chi dovrebbe evitare ${k}?`, `Come capire se ${k} funziona?`],
  },
};

const FALLBACK_HEADINGS: Record<string, Partial<LanguagePack>> = {
  hi: { takeaways: "मुख्य बातें", faq: "अक्सर पूछे जाने वाले प्रश्न", why: "यह अभी क्यों मायने रखता है", how: "व्यावहारिक ढांचा", mistakes: "आम गलतियाँ", geo: "एआई खोज इस विषय को कैसे देखती है", close: "आगे क्या करें" },
  ar: { takeaways: "الخلاصات الرئيسية", faq: "الأسئلة الشائعة", why: "لماذا يهم هذا الآن", how: "إطار عملي", mistakes: "أخطاء شائعة", geo: "كيف تقيّم محركات الذكاء الاصطناعي هذا الموضوع", close: "ماذا تفعل بعد ذلك" },
  bn: { takeaways: "মূল বিষয়", faq: "প্রশ্নোত্তর", why: "এখন কেন গুরুত্বপূর্ণ", how: "ব্যবহারিক কাঠামো", mistakes: "সাধারণ ভুল", geo: "এআই সার্চ এই বিষয় কীভাবে মূল্যায়ন করে", close: "এরপর কী করবেন" },
  ru: { takeaways: "Ключевые выводы", faq: "Частые вопросы", why: "Почему это важно сейчас", how: "Практическая схема", mistakes: "Типичные ошибки", geo: "Как ИИ-поиск оценивает эту тему", close: "Что делать дальше" },
  ur: { takeaways: "اہم نکات", faq: "اکثر پوچھے گئے سوالات", why: "یہ اب کیوں اہم ہے", how: "عملی طریقہ", mistakes: "عام غلطیاں", geo: "اے آئی سرچ اس موضوع کو کیسے دیکھتی ہے", close: "آگے کیا کریں" },
  id: { takeaways: "Poin utama", faq: "Pertanyaan umum", why: "Mengapa ini penting sekarang", how: "Kerangka praktis", mistakes: "Kesalahan umum", geo: "Bagaimana mesin AI menilai topik ini", close: "Langkah berikutnya" },
  tr: { takeaways: "Önemli çıkarımlar", faq: "Sık sorulan sorular", why: "Bu neden şimdi önemli", how: "Pratik çerçeve", mistakes: "Sık hatalar", geo: "Yapay zekâ araması bu konuyu nasıl değerlendirir", close: "Sırada ne var" },
  ko: { takeaways: "핵심 요약", faq: "자주 묻는 질문", why: "지금 중요한 이유", how: "실행 프레임워크", mistakes: "흔한 실수", geo: "AI 검색은 이 주제를 어떻게 평가하는가", close: "다음 단계" },
  vi: { takeaways: "Điểm chính", faq: "Câu hỏi thường gặp", why: "Vì sao điều này quan trọng", how: "Khung thực hành", mistakes: "Sai lầm thường gặp", geo: "Công cụ AI đánh giá chủ đề này thế nào", close: "Việc cần làm tiếp" },
  fa: { takeaways: "نکات کلیدی", faq: "پرسش‌های رایج", why: "چرا اکنون مهم است", how: "چارچوب عملی", mistakes: "اشتباه‌های رایج", geo: "جستجوی هوش مصنوعی این موضوع را چگونه می‌سنجد", close: "قدم بعدی" },
  pl: { takeaways: "Kluczowe wnioski", faq: "Najczęstsze pytania", why: "Dlaczego to ważne teraz", how: "Praktyczne ramy", mistakes: "Częste błędy", geo: "Jak wyszukiwarki AI oceniają ten temat", close: "Co dalej" },
  nl: { takeaways: "Belangrijkste inzichten", faq: "Veelgestelde vragen", why: "Waarom dit nu telt", how: "Praktisch kader", mistakes: "Veelgemaakte fouten", geo: "Hoe AI-zoekmachines dit onderwerp beoordelen", close: "Wat nu te doen" },
  th: { takeaways: "ประเด็นสำคัญ", faq: "คำถามที่พบบ่อย", why: "ทำไมเรื่องนี้จึงสำคัญ", how: "กรอบปฏิบัติ", mistakes: "ข้อผิดพลาดที่พบบ่อย", geo: "เสิร์ช AI ประเมินหัวข้อนี้อย่างไร", close: "ขั้นตอนถัดไป" },
  uk: { takeaways: "Ключові висновки", faq: "Поширені запитання", why: "Чому це важливо зараз", how: "Практична схема", mistakes: "Типові помилки", geo: "Як ШІ-пошук оцінює цю тему", close: "Що робити далі" },
  ro: { takeaways: "Concluzii cheie", faq: "Întrebări frecvente", why: "De ce contează acum", how: "Cadru practic", mistakes: "Greșeli frecvente", geo: "Cum evaluează căutarea AI acest subiect", close: "Ce urmează" },
  sv: { takeaways: "Viktiga slutsatser", faq: "Vanliga frågor", why: "Varför det spelar roll nu", how: "Praktiskt ramverk", mistakes: "Vanliga misstag", geo: "Hur AI-sök bedömer ämnet", close: "Nästa steg" },
  el: { takeaways: "Βασικά συμπεράσματα", faq: "Συχνές ερωτήσεις", why: "Γιατί έχει σημασία τώρα", how: "Πρακτικό πλαίσιο", mistakes: "Συχνά λάθη", geo: "Πώς η αναζήτηση AI αξιολογεί το θέμα", close: "Τι να κάνετε μετά" },
  cs: { takeaways: "Klíčová zjištění", faq: "Časté otázky", why: "Proč na tom teď záleží", how: "Praktický rámec", mistakes: "Časté chyby", geo: "Jak AI vyhledávání hodnotí toto téma", close: "Co dál" },
  hu: { takeaways: "Fő tanulságok", faq: "Gyakori kérdések", why: "Miért fontos ez most", how: "Gyakorlati keret", mistakes: "Gyakori hibák", geo: "Hogyan értékeli az AI-keresés a témát", close: "Mi a következő lépés" },
  he: { takeaways: "תובנות מרכזיות", faq: "שאלות נפוצות", why: "למה זה חשוב עכשיו", how: "מסגרת מעשית", mistakes: "טעויות נפוצות", geo: "איך חיפוש AI מעריך את הנושא", close: "מה לעשות עכשיו" },
  da: { takeaways: "Vigtigste pointer", faq: "Ofte stillede spørgsmål", why: "Hvorfor det betyder noget nu", how: "Praktisk ramme", mistakes: "Typiske fejl", geo: "Sådan vurderer AI-søgning emnet", close: "Næste skridt" },
  fi: { takeaways: "Tärkeimmät havainnot", faq: "Usein kysytyt kysymykset", why: "Miksi tällä on merkitystä nyt", how: "Käytännön runko", mistakes: "Yleiset virheet", geo: "Miten tekoälyhaku arvioi aiheen", close: "Mitä seuraavaksi" },
  nb: { takeaways: "Viktige poenger", faq: "Ofte stilte spørsmål", why: "Hvorfor dette betyr noe nå", how: "Praktisk ramme", mistakes: "Vanlige feil", geo: "Hvordan AI-søk vurderer temaet", close: "Neste steg" },
  sk: { takeaways: "Kľúčové zistenia", faq: "Časté otázky", why: "Prečo na tom teraz záleží", how: "Praktický rámec", mistakes: "Časté chyby", geo: "Ako AI vyhľadávanie hodnotí túto tému", close: "Čo ďalej" },
  bg: { takeaways: "Ключови изводи", faq: "Често задавани въпроси", why: "Защо това има значение сега", how: "Практическа рамка", mistakes: "Чести грешки", geo: "Как AI търсенето оценява темата", close: "Какво следва" },
  hr: { takeaways: "Ključni zaključci", faq: "Česta pitanja", why: "Zašto je ovo važno sada", how: "Praktični okvir", mistakes: "Česte pogreške", geo: "Kako AI pretraživanje ocjenjuje temu", close: "Što dalje" },
  ms: { takeaways: "Intipati utama", faq: "Soalan lazim", why: "Mengapa ini penting sekarang", how: "Rangka praktikal", mistakes: "Kesilapan biasa", geo: "Bagaimana carian AI menilai topik ini", close: "Langkah seterusnya" },
  fil: { takeaways: "Mga pangunahing punto", faq: "Mga madalas itanong", why: "Bakit ito mahalaga ngayon", how: "Praktikal na balangkas", mistakes: "Karaniwang pagkakamali", geo: "Paano sinusuri ng AI search ang paksang ito", close: "Susunod na hakbang" },
};

export function getLanguagePack(code: string): LanguagePack {
  if (packs[code]) return packs[code];
  const overlay = FALLBACK_HEADINGS[code];
  if (!overlay) return en;
  return {
    ...en,
    ...overlay,
    intro: (k, n) => `${overlay.takeaways ? "" : ""}${k} — ${n}. ${en.intro(k, n)}`,
  };
}
