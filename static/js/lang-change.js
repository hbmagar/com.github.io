(function () {
  'use strict';
  const SHORT = { 'en-US': 'Eng', ne: 'Nep', 'zh-CN': 'Chi', ko: 'Kor', ja: 'Jpn', ru: 'Rus', 'fr-CA': 'Fra', 'pt-BR': 'Por', 'en-AU': 'Eng' };
  // column order of each row below; en-US and en-AU keep the page's English
  const COLS = ['ne', 'zh-CN', 'ko', 'ja', 'ru', 'fr-CA', 'pt-BR'];
  const DICT = {
 "Products": [
  "उत्पादनहरू",
  "产品",
  "제품",
  "製品",
  "Продукты",
  "Produits",
  "Produtos"
 ],
 "Solutions": [
  "समाधानहरू",
  "解决方案",
  "솔루션",
  "ソリューション",
  "Решения",
  "Solutions",
  "Soluções"
 ],
 "Learn": [
  "सिक्नुहोस्",
  "学习",
  "학습",
  "学ぶ",
  "Обучение",
  "Apprendre",
  "Aprender"
 ],
 "Support": [
  "सहयोग",
  "支持",
  "지원",
  "サポート",
  "Поддержка",
  "Assistance",
  "Suporte"
 ],
 "Light": [
  "उज्यालो",
  "浅色",
  "라이트",
  "ライト",
  "Светлая",
  "Clair",
  "Claro"
 ],
 "Dark": [
  "अँध्यारो",
  "深色",
  "다크",
  "ダーク",
  "Тёмная",
  "Sombre",
  "Escuro"
 ],
 "System": [
  "प्रणाली",
  "跟随系统",
  "시스템",
  "システム",
  "Системная",
  "Système",
  "Sistema"
 ],
 "Enterprise Technology Partner": [
  "इन्टरप्राइज प्रविधि साझेदार",
  "企业技术合作伙伴",
  "엔터프라이즈 기술 파트너",
  "企業向けテクノロジーパートナー",
  "Технологический партнёр для бизнеса",
  "Partenaire technologique des entreprises",
  "Parceiro de tecnologia empresarial"
 ],
 "Software Development": [
  "सफ्टवेयर विकास",
  "软件开发",
  "소프트웨어 개발",
  "ソフトウェア開発",
  "Разработка ПО",
  "Développement logiciel",
  "Desenvolvimento de software"
 ],
 "Fully Managed IT Solutions": [
  "पूर्ण व्यवस्थित आईटी समाधान",
  "全托管 IT 解决方案",
  "완전 관리형 IT 솔루션",
  "フルマネージドITソリューション",
  "Полностью управляемые ИТ-решения",
  "Solutions TI entièrement gérées",
  "Soluções de TI totalmente gerenciadas"
 ],
 "From custom web platforms to 24/7 infrastructure management, we provide the complete technical backbone your business needs to scale securely and efficiently.": [
  "कस्टम वेब प्लेटफर्मदेखि २४/७ पूर्वाधार व्यवस्थापनसम्म, तपाईंको व्यवसायलाई सुरक्षित र प्रभावकारी रूपमा विस्तार गर्न चाहिने सम्पूर्ण प्राविधिक आधार हामी प्रदान गर्छौं।",
  "从定制网络平台到全天候基础设施管理，我们提供企业安全高效扩展所需的完整技术支撑。",
  "맞춤형 웹 플랫폼부터 연중무휴 인프라 관리까지, 안전하고 효율적인 성장에 필요한 모든 기술 기반을 제공합니다.",
  "カスタムWebプラットフォームから24時間365日のインフラ管理まで、安全で効率的な成長を支える技術基盤を提供します。",
  "От веб-платформ на заказ до круглосуточного управления инфраструктурой: всё для безопасного и эффективного роста вашего бизнеса.",
  "Des plateformes Web sur mesure à la gestion d’infrastructure 24 h/24, nous fournissons toute la base technique pour croître de façon sûre et efficace.",
  "De plataformas web sob medida à gestão de infraestrutura 24 horas, oferecemos toda a base técnica para sua empresa crescer com segurança e eficiência."
 ],
 "Cybersecurity and Compliance": [
  "साइबर सुरक्षा र अनुपालन",
  "网络安全与合规",
  "사이버 보안 및 규정 준수",
  "サイバーセキュリティとコンプライアンス",
  "Кибербезопасность и соответствие требованиям",
  "Cybersécurité et conformité",
  "Cibersegurança e conformidade"
 ],
 "Zero-Trust Security for Every System": [
  "हरेक प्रणालीका लागि जिरो-ट्रस्ट सुरक्षा",
  "为每个系统提供零信任安全",
  "모든 시스템을 위한 제로 트러스트 보안",
  "すべてのシステムにゼロトラストセキュリティ",
  "Нулевое доверие для каждой системы",
  "Sécurité Zero Trust pour chaque système",
  "Segurança Zero Trust para todos os sistemas"
 ],
 "Threat detection, access control and compliance automation that protect your data and your customers.": [
  "तपाईंको डेटा र ग्राहकको रक्षा गर्ने खतरा पहिचान, पहुँच नियन्त्रण र अनुपालन स्वचालन।",
  "威胁检测、访问控制与合规自动化，保护您的数据和客户。",
  "데이터와 고객을 보호하는 위협 탐지, 접근 제어, 규정 준수 자동화.",
  "データと顧客を守る脅威検知、アクセス制御、コンプライアンス自動化。",
  "Обнаружение угроз, контроль доступа и автоматизация соответствия защищают ваши данные и клиентов.",
  "Détection des menaces, contrôle d’accès et conformité automatisée pour protéger vos données et vos clients.",
  "Detecção de ameaças, controle de acesso e conformidade automatizada para proteger seus dados e clientes."
 ],
 "Training and Certification": [
  "तालिम र प्रमाणीकरण",
  "培训与认证",
  "교육 및 인증",
  "トレーニングと認定",
  "Обучение и сертификация",
  "Formation et certification",
  "Treinamento e certificação"
 ],
 "Give Your Team Skills That Last": [
  "तपाईंको टोलीलाई दीर्घकालीन सीप दिनुहोस्",
  "让团队掌握长久技能",
  "팀에 오래가는 역량을",
  "チームに長く役立つスキルを",
  "Навыки для команды надолго",
  "Des compétences durables pour votre équipe",
  "Competências duradouras para sua equipe"
 ],
 "Cloud, security and DevOps learning paths led by certified engineers.": [
  "प्रमाणित इन्जिनियरहरूद्वारा सञ्चालित क्लाउड, सुरक्षा र DevOps सिकाइ मार्ग।",
  "由认证工程师主讲的云、安全与 DevOps 学习路径。",
  "공인 엔지니어가 이끄는 클라우드, 보안, DevOps 학습 과정.",
  "認定エンジニアが指導するクラウド、セキュリティ、DevOpsの学習コース。",
  "Курсы по облакам, безопасности и DevOps от сертифицированных инженеров.",
  "Parcours infonuagique, sécurité et DevOps animés par des ingénieurs certifiés.",
  "Trilhas de nuvem, segurança e DevOps com engenheiros certificados."
 ],
 "Explore Services": [
  "सेवाहरू हेर्नुहोस्",
  "浏览服务",
  "서비스 살펴보기",
  "サービスを見る",
  "Наши услуги",
  "Découvrir les services",
  "Ver serviços"
 ],
 "Explore Solutions": [
  "समाधान हेर्नुहोस्",
  "浏览解决方案",
  "솔루션 살펴보기",
  "ソリューションを見る",
  "Наши решения",
  "Découvrir les solutions",
  "Ver soluções"
 ],
 "Browse Training": [
  "तालिम हेर्नुहोस्",
  "浏览培训",
  "교육 살펴보기",
  "研修を見る",
  "Смотреть курсы",
  "Voir les formations",
  "Ver treinamentos"
 ],
 "Get IT Support": [
  "आईटी सहयोग लिनुहोस्",
  "获取 IT 支持",
  "IT 지원 받기",
  "ITサポートを依頼",
  "ИТ-поддержка",
  "Obtenir de l’aide TI",
  "Obter suporte de TI"
 ],
 "Latest Updates": [
  "नयाँ अपडेट",
  "最新动态",
  "최신 소식",
  "最新情報",
  "Новости",
  "Actualités",
  "Novidades"
 ],
 "Highlights from Cyber Security": [
  "साइबर सुरक्षाका मुख्य झलक",
  "网络安全精选",
  "사이버 보안 주요 소식",
  "サイバーセキュリティの注目情報",
  "Главное о кибербезопасности",
  "À la une en cybersécurité",
  "Destaques de cibersegurança"
 ],
 "Events": [
  "कार्यक्रम",
  "活动",
  "이벤트",
  "イベント",
  "События",
  "Événements",
  "Eventos"
 ],
 "Customer Story": [
  "ग्राहकको कथा",
  "客户案例",
  "고객 사례",
  "お客様事例",
  "Истории клиентов",
  "Témoignage client",
  "Caso de cliente"
 ],
 "Training": [
  "तालिम",
  "培训",
  "교육",
  "トレーニング",
  "Обучение",
  "Formation",
  "Treinamento"
 ],
 "Community": [
  "समुदाय",
  "社区",
  "커뮤니티",
  "コミュニティ",
  "Сообщество",
  "Communauté",
  "Comunidade"
 ]
};

  Object.assign(DICT, {"Future-Proof Your IT Infrastructure": ["आफ्नो आईटी पूर्वाधार भविष्यका लागि तयार पार्नुहोस्", "让您的 IT 基础设施面向未来", "미래에 대비하는 IT 인프라", "将来に備えたITインフラ", "ИТ-инфраструктура с запасом на будущее", "Préparez votre infrastructure TI à l’avenir", "Prepare sua infraestrutura de TI para o futuro"], "Join our upcoming live webinar where our senior architects break down zero-trust security frameworks, cloud cost optimization, and automated disaster recovery for modern enterprises.": ["हाम्रो आगामी लाइभ वेबिनारमा वरिष्ठ आर्किटेक्टहरूले जिरो-ट्रस्ट सुरक्षा, क्लाउड लागत अनुकूलन र स्वचालित विपद् पुनर्प्राप्ति बुझाउनेछन्।", "欢迎参加直播研讨会，资深架构师将讲解零信任安全框架、云成本优化与自动化灾难恢复。", "라이브 웨비나에서 수석 아키텍트가 제로 트러스트 보안, 클라우드 비용 최적화, 자동 재해 복구를 설명합니다.", "ライブウェビナーで、シニアアーキテクトがゼロトラスト、クラウドコスト最適化、自動災害復旧を解説します。", "На вебинаре ведущие архитекторы разберут нулевое доверие, оптимизацию расходов на облако и автоматическое аварийное восстановление.", "Au prochain webinaire, nos architectes expliquent le Zero Trust, l’optimisation des coûts infonuagiques et la reprise automatisée après sinistre.", "No próximo webinar, nossos arquitetos explicam Zero Trust, otimização de custos na nuvem e recuperação automatizada de desastres."], "Register for the Webinar": ["वेबिनारमा दर्ता गर्नुहोस्", "报名研讨会", "웨비나 신청", "ウェビナーに申し込む", "Записаться на вебинар", "S’inscrire au webinaire", "Inscrever-se no webinar"], "Live Webinar": ["लाइभ वेबिनार", "直播研讨会", "라이브 웨비나", "ライブウェビナー", "Вебинар", "Webinaire en direct", "Webinar ao vivo"], "Global Logistics Leader": ["विश्वव्यापी लजिस्टिक्स अग्रणी", "全球物流领军企业", "글로벌 물류 선도 기업", "世界的な物流大手", "Мировой лидер логистики", "Chef de file mondial de la logistique", "Líder global em logística"], "Products": ["उत्पादनहरू", "产品", "제품", "製品", "Продукты", "Produits", "Produtos"], "Resources": ["स्रोतहरू", "资源", "자료", "リソース", "Ресурсы", "Ressources", "Recursos"], "Company": ["कम्पनी", "公司", "회사", "会社情報", "Компания", "Entreprise", "Empresa"], "Community": ["समुदाय", "社区", "커뮤니티", "コミュニティ", "Сообщество", "Communauté", "Comunidade"], "Software Products": ["सफ्टवेयर उत्पादन", "软件产品", "소프트웨어 제품", "ソフトウェア製品", "Программные продукты", "Produits logiciels", "Produtos de software"], "Managed IT": ["व्यवस्थित आईटी", "托管 IT", "관리형 IT", "マネージドIT", "ИТ-аутсорсинг", "TI gérées", "TI gerenciada"], "By Industry": ["उद्योग अनुसार", "按行业", "산업별", "業種別", "По отраслям", "Par secteur", "Por setor"], "By Challenge": ["चुनौती अनुसार", "按挑战", "과제별", "課題別", "По задачам", "Par défi", "Por desafio"], "Use Cases": ["प्रयोगका उदाहरण", "应用场景", "활용 사례", "活用事例", "Сценарии", "Cas d’usage", "Casos de uso"], "Get Help": ["सहयोग पाउनुहोस्", "获取帮助", "도움받기", "ヘルプ", "Помощь", "Obtenir de l’aide", "Obter ajuda"], "About Us": ["हाम्रो बारेमा", "关于我们", "회사 소개", "私たちについて", "О нас", "À propos", "Sobre nós"], "Contact": ["सम्पर्क", "联系我们", "문의", "お問い合わせ", "Контакты", "Nous joindre", "Contato"]});

  const toggle = document.getElementById('langToggle');
  const menu = document.getElementById('langMenu');
  const buttons = Array.from(menu.querySelectorAll('button'));

  // remember the English text of every translatable node
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.nodeValue.replace(/\s+/g, ' ').trim();
    if (DICT[key] && !menu.contains(node)) nodes.push({ node, key, original: node.nodeValue });
  }

  function apply(lang) {
    const button = buttons.find(b => b.dataset.lang === lang) || buttons[0];
    lang = button.dataset.lang;
    const col = COLS.indexOf(lang);
    nodes.forEach(({ node, key, original }) => {
      node.nodeValue = col < 0 ? original : original.replace(original.trim(), () => DICT[key][col]);
    });
    document.documentElement.lang = lang;
    document.getElementById('langShort').textContent = SHORT[lang];
    buttons.forEach(b => b.setAttribute('aria-checked', String(b === button)));
    toggle.setAttribute('aria-label', 'Language: ' + button.firstChild.textContent.trim());
  }

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    apply(button.dataset.lang);
    setOpen(false);
    toggle.focus();
  });
  document.addEventListener('click', e => { if (!e.target.closest('.lang-picker')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  apply('en-US'); // not saved, so every load starts in English
})();