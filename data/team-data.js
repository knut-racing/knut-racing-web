/**
 * KNUT RACING — 팀 데이터 및 스폰서 문의 설정 파일
 * ------------------------------------------------------------------
 * 포스터 정보, 2026 대회 참가·수상 실적, 개발 중인 CATIA 프레임 및 연락처가 반영되어 있습니다.
 * 사진이나 텍스트를 바꿀 때 이 파일만 수정하면 전체 페이지에 자동 반영됩니다.
 */

window.KNUT_DATA = {
  meta: {
    teamName: "KNUT RACING",
    universityKr: "국립한국교통대학교",
    universityEn: "Korea National University of Transportation",
    divisionKr: "E-Formula 자작 포뮬러 팀",
    divisionEn: "E-Formula Student Motorsport Team",
    campusAddressKr: "충청북도 충주시 대학로 50 국립한국교통대학교",
    campusAddressEn: "50 Daehak-ro, Chungju-si, Chungcheongbuk-do, Republic of Korea",
    projectManager: "손준혁",
    phone: "010-9684-0429",
    email: "knut.formula0429@gmail.com",
    instagramHandle: "@knut_racing_",
    instagramUrl: "https://www.instagram.com/knut_racing_/",
    githubRepoUrl: "https://github.com/knut-racing/knut-racing-web",
    // [선택] Formspree 등 무료 폼 엔드포인트를 발급받으면 아래에 URL을 넣으세요.
    formEndpoint: "",
    // [선택] 모든 방문자/팀원이 홈페이지에서 바로 활동 사진을 업로드·공유하려면
    // Supabase 무료 프로젝트 URL과 Anon Key를 입력하세요 (README.md 참고).
    supabaseUrl: "",
    supabaseAnonKey: "",
    supabaseBucket: "activity-photos",
    supabaseTable: "activities"
  },

  hero: {
    eyebrowKr: "국립한국교통대학교 자작 포뮬러 팀 · E-FORMULA",
    eyebrowEn: "KOREA NATIONAL UNIV. OF TRANSPORTATION · E-FORMULA",
    titleLine1: "KNUT RACING",
    titleLine2: "E-FORMULA TEAM",
    subtitleKr:
      "국립한국교통대학교 학사과정 학생들로 구성된 E-Formula 자작자동차 팀입니다. 2026 스마트 e-모빌리티 금상·대상 수상과 AI·S/W 모빌리티 대회 경험을 바탕으로, 2027 Formula Student Korea & China 및 KSAE EV 출전을 향한 차세대 전기 포뮬러 머신을 직접 설계·제작하고 있습니다.",
    subtitleEn:
      "KNUT Racing is the E-Formula student motorsport team at Korea National University of Transportation. Building on our 2026 Smart E-Mobility Gold & Grand Prize achievements, we are engineering our next-gen electric formula car for 2027 Formula Student Korea, China, and KSAE EV.",
    stats: [
      { value: "E-Formula", labelKr: "자작 전기 포뮬러 설계·제작", labelEn: "Electric Formula Racecar" },
      { value: "2026 수상", labelKr: "스마트 e-모빌리티 금상 & 대상", labelEn: "2026 Gold & Grand Prize" },
      { value: "2027 목표", labelKr: "FS Korea · FS China · KSAE EV", labelEn: "2027 Target Events" },
      { value: "6 Teams", labelKr: "차체·조향/서스펜션·파워트레인·에어로·운영·미디어", labelEn: "Specialized Sub-Teams" }
    ]
  },

  competitions: {
    eyebrow: "2027 COMPETITION ROADMAP",
    titleKr: "2027 시즌 참가 목표 대회",
    titleEn: "2027 Target Competitions",
    leadKr:
      "2026 시즌 실차 검증과 수상 경험을 토대로 국내 KSAE EV 부문과 학술대회, 그리고 Formula Student Korea & China 무대에 도전합니다.",
    leadEn:
      "Advancing from 2026 competition awards to domestic KSAE and international Formula Student stages in Korea and China.",
    events: [
      {
        year: "2027",
        badge: "DOMESTIC FORMULA",
        nameKr: "2027 Formula Student Korea",
        nameEn: "2027 Formula Student Korea",
        descKr: "국내 포뮬러 스튜던트 정규 규정에 맞춘 E-Formula 머신 설계 검증 및 주행 경기 참가",
        descEn: "E-Formula technical inspection and dynamic racing at Formula Student Korea."
      },
      {
        year: "2027",
        badge: "INTERNATIONAL",
        nameKr: "2027 Formula Student China",
        nameEn: "2027 Formula Student China",
        descKr: "해외 유수 대학 팀들과 경쟁하는 국제 포뮬러 대회 출전 및 글로벌 기술 교류",
        descEn: "Competing internationally and exchanging engineering knowledge at Formula Student China."
      },
      {
        year: "2027",
        badge: "KSAE EV",
        nameKr: "2027 KSAE EV 부문",
        nameEn: "2027 KSAE EV Division",
        descKr: "한국자동차공학회 대학생 자작자동차대회 전기자동차(EV) 부문 참가",
        descEn: "Competing in the Electric Vehicle division at the KSAE Student Formula competition."
      },
      {
        year: "2027",
        badge: "ACADEMIC",
        nameKr: "2027 KSAE 추계학술대회",
        nameEn: "2027 KSAE Fall Conference",
        descKr: "자작 포뮬러 차량 설계·동역학·전장 연구 성과 학술 논문 및 기술 발표 참가",
        descEn: "Presenting chassis, dynamics, and EV engineering research at the KSAE Conference."
      }
    ]
  },

  whySponsor: {
    eyebrow: "PARTNERSHIP VALUE",
    titleKr: "KNUT RACING과 함께하는 기업 협력 가치",
    titleEn: "Why Partner With KNUT RACING",
    leadKr:
      "정해진 후원 등급이나 형식에 얽매이지 않고, 기업의 지원 방향과 팀의 엔지니어링 활동을 유연하게 연결합니다.",
    leadEn:
      "Flexible industry collaboration tailored to your brand visibility, engineering goals, and talent outreach.",
    pillars: [
      {
        code: "01",
        tag: "PROVEN TRACK RECORD",
        titleKr: "수상으로 검증된 실전 제작·주행 역량",
        titleEn: "Award-Proven Build & Track Record",
        descKr:
          "2026 스마트 e-모빌리티 경진대회 금상 및 에너지챌린지 대상, AI·S/W 모빌리티 경진대회 참가 등 실제 결과물로 증명된 팀과 함께합니다.",
        descEn:
          "Partner with a team backed by real 2026 competition awards and autonomous/EV build experience."
      },
      {
        code: "02",
        tag: "DOMESTIC & GLOBAL PR",
        titleKr: "국내·국제 대회 및 미디어팀 홍보 노출",
        titleEn: "Trackside & Media Team Coverage",
        descKr:
          "Formula Student Korea·China, KSAE EV 현장의 차량·팀웨어 노출은 물론, 미디어 팀이 제작하는 스폰서십 전용 영상·사진 및 SNS(@knut_racing_) 콘텐츠로 브랜드를 알립니다.",
        descEn:
          "Brand exposure at Korea, China, and KSAE events alongside dedicated Media Team photo/video storytelling."
      },
      {
        code: "03",
        tag: "ENGINEERING TALENT",
        titleKr: "실무 툴·전기전장 역량을 갖춘 인재 교류",
        titleEn: "Hands-On Automotive Talent",
        descKr:
          "CATIA·Ansys·SolidWorks 기반 3D 설계·해석과 전기 구동·차량 전장 시스템 제작을 직접 경험한 학사과정 엔지니어들과 산학 접점을 형성할 수 있습니다.",
        descEn:
          "Connect with students experienced in CATIA, Ansys, SolidWorks, electric drivetrains, and vehicle electronics."
      },
      {
        code: "04",
        tag: "FLEXIBLE SUPPORT",
        titleKr: "기업 맞춤형 유연한 파트너십 협의",
        titleEn: "Flexible Partnership Structure",
        descKr:
          "고정된 스폰서 등급 없이 재정 후원, 물품·부품 지원, 정밀 가공, 기술 자문 등 기업 상황에 가장 알맞은 형태로 개별 협의를 진행합니다.",
        descEn:
          "No rigid tier lock-ins—we tailor financial, component, machining, or software collaboration directly."
      }
    ]
  },

  cars: [
    {
      id: "catia-frame",
      badge: "IN DEVELOPMENT · CATIA 3D CAD",
      name: "KXXT_01 FRAME",
      subtitleKr: "2027 E-Formula 출전을 위해 CATIA로 자체 설계 중인 차체 스페이스프레임",
      subtitleEn: "In-House CATIA Spaceframe Chassis Under Development for 2027 E-Formula",
      image: "./assets/images/catia-frame.jpg",
      isCad: true,
      summaryKr:
        "프론트 벌크헤드, 프론트/메인 롤후프, 운전석 방화벽 및 후방 배터리·전기 구동계 마운트 구획까지 E-Formula 규정에 맞춰 CATIA에서 3D 튜블러 스페이스프레임을 직접 모델링·검증하고 있습니다.",
      summaryEn:
        "Modeling our E-Formula tubular spaceframe in CATIA—integrating the front bulkhead, roll hoops, cockpit cell, and rear battery/powertrain bay to Formula Student safety regulations.",
      specs: [
        { labelKr: "설계 모델", labelEn: "Assembly", value: "KXXT_01 Spaceframe (CATIA)" },
        { labelKr: "주요 구조", labelEn: "Structure", value: "프론트·메인 롤후프 · 리어 트러스" },
        { labelKr: "패키징 통합", labelEn: "Packaging", value: "배터리 팩 & 방화벽 구조 반영" },
        { labelKr: "후속 검증", labelEn: "Verification", value: "Ansys 구조·비틀림 강성 해석" },
        { labelKr: "담당 파트", labelEn: "Team", value: "차체 팀 · 조향/서스펜션 팀" },
        { labelKr: "적용 목표", labelEn: "Target", value: "2027 FS Korea · China · KSAE EV" }
      ]
    },
    {
      id: "e-formula",
      badge: "E-FORMULA · FULL VEHICLE CONCEPT",
      name: "KNUT E-FORMULA",
      subtitleKr: "전기 구동 · 경량 에어로 · 고강성 차체 기반 자작 전기 포뮬러",
      subtitleEn: "Electric Drive · Aerodynamic Package · In-House Formula Chassis",
      image: "./assets/images/hero-racecar.svg",
      isCad: false,
      summaryKr:
        "차량 부품 3D 모델링부터 동역학·에어로 해석, 전기 구동 및 전장 시스템 통합까지 팀 내부 역량으로 개발하여 국내외 포뮬러 대회에 도전합니다.",
      summaryEn:
        "Designed and built in-house from 3D modeling and vehicle dynamics simulation to aerodynamics and electric powertrain integration.",
      specs: [
        { labelKr: "참가 부문", labelEn: "Category", value: "E-Formula (EV)" },
        { labelKr: "목표 대회", labelEn: "Target Events", value: "FS Korea · FS China · KSAE EV" },
        { labelKr: "설계 · 해석 툴", labelEn: "CAD / CAE", value: "CATIA · SolidWorks · Ansys" },
        { labelKr: "파워트레인", labelEn: "Powertrain", value: "전기 구동 및 차량 전장 시스템" },
        { labelKr: "공력 장치", labelEn: "Aerodynamics", value: "에어로 다이나믹스 공력 패키지" },
        { labelKr: "차량 동역학", labelEn: "Dynamics", value: "조향 · 서스펜션 지오메트리 설계" }
      ]
    },
    {
      id: "architecture",
      badge: "ENGINEERING ARCHITECTURE",
      name: "DESIGN & CAE",
      subtitleKr: "3D 모델링, 구조·동역학 해석 및 전기전장 시스템 아키텍처",
      subtitleEn: "3D CAD Modeling, Dynamics CAE & EV Systems",
      image: "./assets/images/car-engineering.svg",
      isCad: false,
      summaryKr:
        "학술대회 연구와 실차 제작을 병행하며 차체 강성, 조향·서스펜션 응답성, 고전압·저전압 전장 안정성을 정밀하게 검증합니다.",
      summaryEn:
        "Combining KSAE academic research with hands-on chassis structural validation, suspension kinematics, and EV electronics reliability.",
      specs: [
        { labelKr: "차체 팀", labelEn: "Chassis", value: "차량 부품 3D 모델링 및 제작" },
        { labelKr: "조향·서스펜션", labelEn: "Dynamics", value: "차량 동역학 해석 및 설계" },
        { labelKr: "에어로 팀", labelEn: "Aero", value: "공력 해석 및 공력 장치 설계" },
        { labelKr: "파워트레인 팀", labelEn: "Powertrain", value: "전기 구동 · 차량 전장 설계" },
        { labelKr: "미디어 팀", labelEn: "Media", value: "스폰서십 홍보 영상·사진 제작" },
        { labelKr: "운영 지원 팀", labelEn: "Operations", value: "팀 운영 및 대외협력 관리" }
      ]
    }
  ],

  activities: {
    eyebrow: "ACTIVITIES & TRACK RECORD",
    titleKr: "팀 주요 활동 및 대회 실적",
    titleEn: "Team Activities & Competition Record",
    leadKr:
      "실전 대회 참가 및 수상, 타 대학 자작차 팀과의 기술 교류를 통해 E-Formula 완성도를 끌어올리고 있습니다.",
    leadEn:
      "Building real-world engineering capability through 2026 competition awards and inter-university technical exchanges.",
    items: [
      {
        tag: "2026 AI·S/W MOBILITY",
        date: "2026 · ENTRY 108",
        titleKr: "2026 대학생 AI·S/W 모빌리티 경진대회 참가",
        titleEn: "2026 Student AI·S/W Mobility Competition",
        image: "./assets/images/sw-mobility-2026.jpg",
        descKr:
          "엔트리 108번 한국교통대학교 팀으로 참가해 피트 정비 및 센서·제어 시스템 통합 테스트를 수행하며 소프트웨어·자율주행 모빌리티 실전 경험을 축적했습니다.",
        descEn:
          "Competed as Entry #108, performing trackside vehicle checks and integrating software/sensor control systems."
      },
      {
        tag: "2026 SMART E-MOBILITY",
        date: "2026. 10. 02 ~ 10. 04 · 영광",
        titleKr: "2026 대학생 스마트 e-모빌리티 경진대회 참가",
        titleEn: "2026 Smart E-Mobility Competition",
        image: "./assets/images/smart-emobility-team.jpg",
        descKr:
          "한국자동차연구원 E모빌리티연구센터 영광분원에서 개최된 대회에 팀원들이 대거 참가하여 전기 모빌리티 설계 및 실차 주행 역량을 겨뤘습니다.",
        descEn:
          "Competed at KATECH E-Mobility Research Center in Yeonggwang, validating our electric racecar engineering on track."
      },
      {
        tag: "AWARD WINNING",
        date: "금상(300만 원) · 에너지챌린지 대상(200만 원)",
        titleKr: "2026 스마트 e-모빌리티 금상 & 에너지챌린지 대상 수상",
        titleEn: "Gold Prize & Energy Challenge Grand Prize",
        image: "./assets/images/smart-emobility-awards.jpg",
        descKr:
          "2026 대학생 스마트 e-모빌리티 경진대회 금상(전남광주통합특별시장상)과 에너지챌린지 대상을 동시 수상하며 설계·제작 및 주행 완성도를 입증했습니다.",
        descEn:
          "Awarded Gold Prize at Smart E-Mobility and Grand Prize at Energy Challenge, proving vehicle performance and efficiency."
      },
      {
        tag: "TECH EXCHANGE",
        date: "INTER-UNIVERSITY COLLABORATION",
        titleKr: "국민대학교 자작차 팀 방문 · 기술 교류",
        titleEn: "Kookmin Univ. Racing Team Technical Exchange",
        image: "./assets/images/kookmin-exchange.svg",
        descKr:
          "타 대학 우수 자작차 팀인 국민대학교를 방문해 차체 제작 공정, 서스펜션·전장 패키징 및 대회 운영 노하우를 교류하며 2027 E-Formula 설계에 반영했습니다.",
        descEn:
          "Visited Kookmin University's student racing team to exchange fabrication, packaging, and competition preparation insights."
      }
    ]
  },

  brandingZones: [
    {
      id: "nose",
      num: "01",
      nameKr: "프론트 노즈콘 & 프론트 윙",
      nameEn: "Front Nosecone & Front Wing",
      placementTag: "FRONT LIVERY",
      noteKr: "대회 주행 샷과 정면 공식 사진에서 가장 먼저 시선이 머무는 전면 핵심 로고 배치 구역입니다. (세부 크기·위치는 후원 협의 시 맞춤 조율)",
      noteEn: "Primary frontal camera and track-shot focal zone. Exact dimensions are coordinated directly with each partner.",
      cx: 135,
      cy: 155
    },
    {
      id: "sidepod",
      num: "02",
      nameKr: "사이드포드 & 메인 카울",
      nameEn: "Sidepod & Main Cowl",
      placementTag: "SIDE LIVERY",
      noteKr: "측면 섀시에서 가장 넓은 면적을 차지해 기업명·브랜드 심볼을 가장 선명하게 노출할 수 있는 구역입니다.",
      noteEn: "Widest lateral bodywork surface offering high legibility from pit lane and trackside media angles.",
      cx: 350,
      cy: 165
    },
    {
      id: "rearwing",
      num: "03",
      nameKr: "리어 윙 엔드플레이트 & 메인 플레인",
      nameEn: "Rear Wing Endplate & Main Plane",
      placementTag: "HIGH-ELEVATION LIVERY",
      noteKr: "높은 위치에 자리한 공력 장치로, 트랙 주행 및 피트 정차 시 원거리에서도 브랜드 로고가 뚜렷하게 보입니다.",
      noteEn: "Elevated aero surface ensuring crisp long-distance visibility across both trackside and pit environments.",
      cx: 605,
      cy: 108
    },
    {
      id: "rollhoop",
      num: "04",
      nameKr: "롤후프 & 전장/구동 커버",
      nameEn: "Roll Hoop & Powertrain Cover",
      placementTag: "TECHNICAL ZONE",
      noteKr: "전기 구동계·전장·소재·가공 등 핵심 기술 협력 파트너사의 로고 및 기술 표기에 적합한 영역입니다.",
      noteEn: "Ideal zone for powertrain, electronics, materials, and precision machining partners.",
      cx: 455,
      cy: 135
    },
    {
      id: "suit",
      num: "05",
      nameKr: "팀 웨어 · 피트 · 미디어 콘텐츠",
      nameEn: "Teamwear, Pit & Media Content",
      placementTag: "MEDIA & EVENTS",
      noteKr: "미디어 팀이 제작하는 스폰서십 홍보 영상/사진, 팀 인스타그램(@knut_racing_), 피트 현수막 및 팀 유니폼에 함께 노출됩니다.",
      noteEn: "Featured across Media Team photo/video content, @knut_racing_ posts, pit banners, and team apparel.",
      cx: 295,
      cy: 112
    }
  ],

  subsystems: [
    {
      code: "TEAM 01",
      nameKr: "차체 팀",
      nameEn: "Chassis Team",
      descKr: "차량 부품 3D 모델링(CATIA·SolidWorks), 구조 해석(Ansys) 및 고강성 프레임 설계·제작",
      descEn: "3D CAD modeling (CATIA, SolidWorks), FEA simulation (Ansys), and chassis fabrication."
    },
    {
      code: "TEAM 02",
      nameKr: "조향 · 서스펜션 팀",
      nameEn: "Steering & Suspension Team",
      descKr: "차량 동역학 해석 및 포뮬러 주행 안정성을 극대화하는 현가·조향 장치 설계",
      descEn: "Vehicle dynamics simulation and steering/suspension geometry design."
    },
    {
      code: "TEAM 03",
      nameKr: "파워트레인 팀",
      nameEn: "Powertrain Team",
      descKr: "E-Formula 전기 구동 시스템 설계 및 고전압/저전압 차량 전장 시스템 개발",
      descEn: "Electric drive architecture and HV/LV vehicle electronics systems."
    },
    {
      code: "TEAM 04",
      nameKr: "에어로 팀",
      nameEn: "Aero Team",
      descKr: "에어로 다이나믹스 유동 해석 및 프론트/리어 윙·디퓨저 등 공력 장치 설계",
      descEn: "Aerodynamics simulation and carbon aero wing/diffuser development."
    },
    {
      code: "TEAM 05",
      nameKr: "운영 지원 팀",
      nameEn: "Operations Support Team",
      descKr: "팀 일정·예산 관리, 국내외 대회 참가 운영 및 기업 스폰서십 대외협력 담당",
      descEn: "Team operations, competition logistics, and corporate partnership coordination."
    },
    {
      code: "TEAM 06",
      nameKr: "미디어 팀",
      nameEn: "Media Team",
      descKr: "활동 기록 및 스폰서십 연계 홍보 영상·사진 촬영/편집, 공식 SNS(@knut_racing_) 운영",
      descEn: "Sponsorship media production, photo/video editing, and official @knut_racing_ channels."
    }
  ],

  partners: {
    noticeKr: "포스터 기준 함께해 주신 파트너·유관 기관이며, 2026–2027 시즌 E-Formula 프로젝트를 함께할 새로운 기업 후원사를 기다립니다.",
    noticeEn: "Partners & organizations featured with KNUT Racing. We welcome new corporate collaborators for the 2026–2027 E-Formula season.",
    list: [
      { name: "BORGWARNER", roleKr: "글로벌 모빌리티·구동 기술 파트너", roleEn: "Automotive Propulsion Partner" },
      { name: "서한이노빌리티", roleKr: "자동차 부품·모빌리티 파트너", roleEn: "Mobility & Components Partner" },
      { name: "Jeonsung", roleKr: "산업 · 기술 협력 파트너", roleEn: "Industrial Partner" },
      { name: "KNUT ANCHOR", roleKr: "국립한국교통대학교 산학·창업 연계", roleEn: "KNUT Innovation & Support" },
      { name: "KSAE", roleKr: "한국자동차공학회", roleEn: "Korea Society of Automotive Engineers" },
      { name: "KATECH", roleKr: "한국자동차연구원", roleEn: "Korea Automotive Technology Institute" }
    ]
  }
};
