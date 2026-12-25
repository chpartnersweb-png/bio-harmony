export const company = {
  name: '株式会社バイオハーモニー',
  representative: '内山 元之（うちやま もとゆき）',
  contactName: '内山',
  phone: '080-3516-9290',
  email: 'ryomakaishu@gmail.com',
  phoneHref: 'tel:08035169290',
  emailHref: 'mailto:ryomakaishu@gmail.com',
};

export const navigation = [
  { href: '#service', label: '支援内容' },
  { href: '#fees', label: '費用' },
  { href: '#flow', label: '受入れの流れ' },
  { href: '#company', label: '会社案内' },
  { href: '#contact', label: '採用を相談する' },
];

export const industries = ['ホテル・宿泊業', '介護', '農業', '飲食料品製造業'];

export const fees = [
  { label: '初期費用', amount: '250,000円' },
  { label: '月額費用', amount: '20,000円' },
];

export const feeConditions = [
  {
    title: '初期費用・月額費用に含まれる支援',
    details: [
      '初期費用には、人材の紹介・採用支援と、入国・就労開始のサポートが含まれます。',
      '月額費用には、就労後の生活相談、日本語学習支援、3ヶ月に1回の定期面談などが含まれます。',
    ],
  },
  {
    title: '住居契約費用・生活備品の負担',
    details: ['住居の契約費用や生活備品代などは別途ご負担いただきます。'],
  },
  {
    title: '税区分と申請・更新費用の確認',
    details: [
      '初期費用は受入人数により変動します。税込・税別の区分と、在留資格の申請・更新にかかる費用の扱いはお問い合わせください。',
    ],
  },
];

export const services = [
  {
    phase: '採用前',
    title: '現地での候補者募集と面接調整',
    details: [
      'インドネシア全土の採用ネットワークと長年の海外ビジネス経験を活かし、仕事内容や雇用条件に合う候補者を探します。',
      'オンライン・対面での面接日程を調整し、雇用契約の締結までお手伝いします。',
    ],
  },
  {
    phase: '受入れ時',
    title: '申請書類の案内と空港への出迎え',
    details: [
      '在留資格の申請、雇用契約、支援計画に必要な書類をご案内し、入国前にガイダンスを行います。',
      '来日後は空港から住居への移動、銀行口座の開設、行政手続き、生活オリエンテーションをお手伝いします。',
    ],
  },
  {
    phase: '就労後',
    title: '母国語での生活相談と定期面談',
    details: [
      '生活相談やカウンセリングは本人の母国語で行い、日本語学習も支援します。',
      '3ヶ月に1回の定期面談で、仕事や生活で困っていることを本人と企業の双方から伺います。',
    ],
  },
];

export const steps = [
  {
    title: '採用条件を伝える',
    description: '業種、任せたい仕事、採用予定人数、希望時期を分かる範囲でお知らせください。',
  },
  {
    title: '候補者と面接する',
    description: '紹介された候補者と面接します。採用する方が決まったら、雇用契約を結びます。',
  },
  {
    title: '受入れ日程を決める',
    description: '案内に沿って書類を準備し、入国日や職場での受入れ日を確認します。',
  },
  {
    title: '就労後の様子を共有する',
    description: '定期面談では、職場での様子や受入れ後に気づいたことをお聞かせください。',
  },
];
