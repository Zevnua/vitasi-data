// 비타시 영양제 데이터 v0.2 — 30종(Gemini 초안·Claude 검수) + 추가 성분(Gemini 웹조사·Claude 검수). 일반 정보이며 의학적 조언이 아님.
window.VITASI_DB = {
  "version": "0.2",
  "supplements": [
    {
      "id": "multivitamin",
      "name": "종합비타민",
      "aliases": [
        "멀티비타민"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 1,
      "tip": "다양한 영양소의 흡수를 위해 식사 직후에 드시는 것이 가장 좋습니다.",
      "goodWith": [
        "omega3",
        "vitd"
      ],
      "avoidWith": []
    },
    {
      "id": "vitc",
      "name": "비타민C",
      "aliases": [
        "아스코르빈산"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 3,
      "tip": "공복 섭취 시 속쓰림을 유발할 수 있으므로 식후에 드시는 것이 안전합니다.",
      "goodWith": [
        "iron",
        "collagen"
      ],
      "avoidWith": []
    },
    {
      "id": "vitd",
      "name": "비타민D",
      "aliases": [
        "칼시페롤"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 4,
      "tip": "지용성 비타민이므로 지방이 포함된 식사 후에 먹어야 흡수가 잘 됩니다.",
      "goodWith": [
        "calcium",
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "vitb",
      "name": "비타민B군",
      "aliases": [
        "비타민B복합체"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 2,
      "tip": "공복에 먹으면 속이 불편할 수 있어 아침 식사 후에 먹는 경우가 많습니다. 소변 색이 진해지는 것은 흔한 현상입니다.",
      "goodWith": [
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "vite",
      "name": "비타민E",
      "aliases": [
        "토코페롤"
      ],
      "category": "비타민",
      "slot": "after_lunch",
      "withFood": "after",
      "fatSoluble": true,
      "order": 1,
      "tip": "지용성이므로 점심 식사 직후에 드시는 것을 권장합니다.",
      "goodWith": [
        "vita",
        "selenium"
      ],
      "avoidWith": []
    },
    {
      "id": "vita",
      "name": "비타민A",
      "aliases": [
        "레티놀"
      ],
      "category": "비타민",
      "slot": "after_dinner",
      "withFood": "after",
      "fatSoluble": true,
      "order": 1,
      "tip": "지방이 있는 식사 후에 드셔야 흡수율이 높아집니다.",
      "goodWith": [
        "vite",
        "zinc"
      ],
      "avoidWith": []
    },
    {
      "id": "vitk2",
      "name": "비타민K2",
      "aliases": [
        "메나퀴논"
      ],
      "category": "비타민",
      "slot": "after_dinner",
      "withFood": "after",
      "fatSoluble": true,
      "order": 2,
      "tip": "지용성이라 지방이 있는 식사 후에 드세요. 혈액응고 관련 약을 복용 중이면 반드시 의사와 상담하세요.",
      "goodWith": [
        "vitd",
        "calcium"
      ],
      "avoidWith": []
    },
    {
      "id": "omega3",
      "name": "오메가3",
      "aliases": [
        "피쉬오일",
        "rTG오메가3"
      ],
      "category": "지방산",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 3,
      "tip": "특유의 비린내를 줄이고 흡수율을 높이기 위해 식사 직후에 드세요.",
      "goodWith": [
        "vitd",
        "vite"
      ],
      "avoidWith": []
    },
    {
      "id": "probiotics",
      "name": "유산균",
      "aliases": [
        "프로바이오틱스"
      ],
      "category": "미생물",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 2,
      "tip": "위산의 영향을 최소화하기 위해 기상 직후 물 한 잔과 함께 드세요.",
      "goodWith": [
        "psyllium"
      ],
      "avoidWith": []
    },
    {
      "id": "magnesium",
      "name": "마그네슘",
      "aliases": [
        "쌀마그네슘"
      ],
      "category": "미네랄",
      "slot": "bedtime",
      "withFood": "any",
      "fatSoluble": false,
      "order": 1,
      "tip": "저녁 식후나 자기 전 30분~1시간 전에 먹는 경우가 많습니다.",
      "goodWith": [
        "calcium",
        "vitd"
      ],
      "avoidWith": []
    },
    {
      "id": "calcium",
      "name": "칼슘",
      "aliases": [
        "해조칼슘"
      ],
      "category": "미네랄",
      "slot": "after_dinner",
      "withFood": "after",
      "fatSoluble": false,
      "order": 3,
      "tip": "식사 후에 나눠 먹는 것이 좋고, 철분·아연과는 2시간 이상 간격을 두세요.",
      "goodWith": [
        "vitd",
        "magnesium"
      ],
      "avoidWith": [
        {
          "id": "iron",
          "gapHours": 2,
          "reason": "칼슘과 철분은 흡수 경로가 같아 서로의 흡수를 방해합니다."
        },
        {
          "id": "zinc",
          "gapHours": 2,
          "reason": "칼슘은 아연의 흡수를 저해할 수 있습니다."
        }
      ]
    },
    {
      "id": "zinc",
      "name": "아연",
      "aliases": [
        "글루콘산아연"
      ],
      "category": "미네랄",
      "slot": "after_lunch",
      "withFood": "after",
      "fatSoluble": false,
      "order": 2,
      "tip": "공복 섭취 시 메스꺼움을 유발할 수 있으므로 식사 후에 드세요.",
      "goodWith": [
        "vita"
      ],
      "avoidWith": [
        {
          "id": "calcium",
          "gapHours": 2,
          "reason": "칼슘과 아연은 서로의 흡수를 방해할 수 있습니다."
        },
        {
          "id": "copper",
          "gapHours": 2,
          "reason": "아연과 구리는 흡수 경로가 겹쳐 시간 간격을 두는 것이 좋습니다."
        }
      ]
    },
    {
      "id": "iron",
      "name": "철분",
      "aliases": [
        "훼리틴"
      ],
      "category": "미네랄",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 3,
      "tip": "공복에 흡수가 잘 되지만 속이 불편하면 식후로 옮기세요. 비타민C와 함께 먹으면 좋습니다.",
      "goodWith": [
        "vitc"
      ],
      "avoidWith": [
        {
          "id": "calcium",
          "gapHours": 2,
          "reason": "칼슘은 철분의 흡수를 방해하므로 시간을 두고 드세요."
        },
        {
          "id": "greentea",
          "gapHours": 2,
          "reason": "녹차의 탄닌 성분이 철분의 흡수를 방해합니다."
        }
      ]
    },
    {
      "id": "folate",
      "name": "엽산",
      "aliases": [
        "비타민B9",
        "활성형엽산"
      ],
      "category": "비타민",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 4,
      "tip": "충분한 흡수를 위해 아침 공복에 드시는 것을 권장합니다.",
      "goodWith": [
        "vitb",
        "iron"
      ],
      "avoidWith": []
    },
    {
      "id": "lutein",
      "name": "루테인",
      "aliases": [
        "마리골드꽃추출물"
      ],
      "category": "카로티노이드",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 4,
      "tip": "지용성 성분이므로 아침 식사 직후에 드시는 것이 흡수에 좋습니다.",
      "goodWith": [
        "omega3"
      ],
      "avoidWith": []
    },
    {
      "id": "milkthistle",
      "name": "밀크씨슬",
      "aliases": [
        "실리마린"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 1,
      "tip": "식사 직후, 매일 비슷한 시간에 드세요.",
      "goodWith": [
        "vitb"
      ],
      "avoidWith": []
    },
    {
      "id": "coq10",
      "name": "코엔자임Q10",
      "aliases": [
        "코큐텐"
      ],
      "category": "항산화제",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "지용성이라 지방이 있는 아침 식사 후에 드세요.",
      "goodWith": [
        "omega3",
        "vitd"
      ],
      "avoidWith": []
    },
    {
      "id": "collagen",
      "name": "콜라겐",
      "aliases": [
        "저분자콜라겐"
      ],
      "category": "단백질",
      "slot": "bedtime",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 2,
      "tip": "공복이나 자기 전 등 편한 시간에 매일 같은 시간에 꾸준히 드세요.",
      "goodWith": [
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "biotin",
      "name": "비오틴",
      "aliases": [
        "비타민B7"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "수용성 비타민으로 아침 식사 후에 드세요.",
      "goodWith": [
        "vitb"
      ],
      "avoidWith": []
    },
    {
      "id": "selenium",
      "name": "셀레늄",
      "aliases": [
        "셀렌"
      ],
      "category": "미네랄",
      "slot": "after_lunch",
      "withFood": "after",
      "fatSoluble": false,
      "order": 3,
      "tip": "식사 후에 드시는 것이 흡수가 잘 되고 위장에 부담이 적습니다.",
      "goodWith": [
        "vite"
      ],
      "avoidWith": []
    },
    {
      "id": "krill",
      "name": "크릴오일",
      "aliases": [
        "인지질크릴오일"
      ],
      "category": "지방산",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 4,
      "tip": "인지질 함량이 높아 흡수가 빠르지만, 식사 직후에 드시는 것이 가장 좋습니다.",
      "goodWith": [
        "vitd"
      ],
      "avoidWith": []
    },
    {
      "id": "redginseng",
      "name": "홍삼",
      "aliases": [
        "진세노사이드"
      ],
      "category": "식물추출물",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 5,
      "tip": "아침 공복에 먹는 경우가 많고, 속이 불편하면 식후로 옮기세요. 늦은 저녁은 피하는 것이 좋습니다.",
      "goodWith": [],
      "avoidWith": []
    },
    {
      "id": "propolis",
      "name": "프로폴리스",
      "aliases": [
        "벌집추출물"
      ],
      "category": "항산화제",
      "slot": "after_meal",
      "withFood": "any",
      "fatSoluble": false,
      "order": 2,
      "tip": "특별한 제약이 적어 하루 중 편한 식사 시간대에 드세요.",
      "goodWith": [
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "glucosamine",
      "name": "글루코사민",
      "aliases": [
        "관절영양제"
      ],
      "category": "아미노당",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "위장 장애를 줄이기 위해 식사 직후에 물과 함께 드세요.",
      "goodWith": [
        "msm"
      ],
      "avoidWith": []
    },
    {
      "id": "msm",
      "name": "MSM",
      "aliases": [
        "식이유황"
      ],
      "category": "미네랄",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "저녁 늦게 드시면 수면을 방해할 수 있으므로 가급적 낮 식후에 드세요.",
      "goodWith": [
        "vitc",
        "glucosamine"
      ],
      "avoidWith": []
    },
    {
      "id": "sawpalmetto",
      "name": "쏘팔메토",
      "aliases": [
        "쏘팔메토열매추출물"
      ],
      "category": "식물추출물",
      "slot": "after_dinner",
      "withFood": "after",
      "fatSoluble": true,
      "order": 4,
      "tip": "지용성 성분이 포함되어 있어 지방이 있는 저녁 식후에 드시는 것이 좋습니다.",
      "goodWith": [
        "zinc"
      ],
      "avoidWith": []
    },
    {
      "id": "arginine",
      "name": "아르기닌",
      "aliases": [
        "L-아르기닌"
      ],
      "category": "아미노산",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 6,
      "tip": "다른 아미노산과의 흡수 경쟁을 피하기 위해 공복에 드시는 것이 효과적입니다.",
      "goodWith": [],
      "avoidWith": []
    },
    {
      "id": "garcinia",
      "name": "가르시니아",
      "aliases": [
        "HCA"
      ],
      "category": "식물추출물",
      "slot": "after_lunch",
      "withFood": "before",
      "fatSoluble": false,
      "order": 4,
      "tip": "보통 점심 식사 30분~1시간 전에 먹습니다. 복용 중인 약이 있으면 전문가와 상담하세요.",
      "goodWith": [],
      "avoidWith": []
    },
    {
      "id": "greentea",
      "name": "녹차추출물",
      "aliases": [
        "카테킨"
      ],
      "category": "식물추출물",
      "slot": "after_lunch",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "카테킨 성분의 흡수와 위장 보호를 위해 식사 후에 드시는 것이 좋습니다.",
      "goodWith": [],
      "avoidWith": [
        {
          "id": "iron",
          "gapHours": 2,
          "reason": "녹차의 카테킨과 탄닌이 철분 흡수를 방해합니다."
        }
      ]
    },
    {
      "id": "psyllium",
      "name": "식이섬유",
      "aliases": [
        "차전자피"
      ],
      "category": "식이섬유",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 7,
      "tip": "물을 충분히 함께 마시고, 다른 영양제·약과는 1~2시간 간격을 두세요.",
      "goodWith": [
        "probiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "curcumin",
      "name": "커큐민",
      "aliases": [
        "강황추출물",
        "Curcumin",
        "울금"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 4,
      "tip": "지용성이라 지방이 있는 식사 직후에 드세요. 담석이 있거나 항응고제를 복용 중이면 의사·약사와 상담하세요.",
      "goodWith": [
        "omega3",
        "vite"
      ],
      "avoidWith": []
    },
    {
      "id": "boswellia",
      "name": "보스웰리아",
      "aliases": [
        "유향",
        "Boswellia",
        "관절보스웰리아"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "식사 후 충분한 물과 함께 드세요. 빈속에 먹으면 속이 불편할 수 있어요.",
      "goodWith": [
        "msm",
        "glucosamine",
        "chondroitin"
      ],
      "avoidWith": []
    },
    {
      "id": "glutathione",
      "name": "글루타치온",
      "aliases": [
        "Glutathione",
        "L-글루타치온",
        "효모추출물"
      ],
      "category": "기타",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 4,
      "tip": "공복에 먹는 경우가 많고, 필름·구강용 제품은 제품 사용법을 따르세요.",
      "goodWith": [
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "hyaluronic",
      "name": "히알루론산",
      "aliases": [
        "Hyaluronic Acid",
        "수분보충",
        "피부보습"
      ],
      "category": "기타",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후 편한 시간에 충분한 물과 함께 매일 같은 시간에 드세요.",
      "goodWith": [
        "collagen",
        "elastin",
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "theanine",
      "name": "테아닌",
      "aliases": [
        "L-테아닌",
        "Theanine",
        "긴장완화"
      ],
      "category": "아미노산",
      "slot": "bedtime",
      "withFood": "any",
      "fatSoluble": false,
      "order": 2,
      "tip": "저녁이나 자기 전에 먹는 경우가 많습니다. 커피 등 카페인 음료와 같은 시간대는 피하는 편이 좋아요.",
      "goodWith": [
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "lactoferrin",
      "name": "락토페린",
      "aliases": [
        "Lactoferrin",
        "우유단백질",
        "다이어트락토페린"
      ],
      "category": "단백질",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 3,
      "tip": "공복에 먹는 경우가 많습니다. 우유 단백질 유래 원료라 우유 알레르기가 있으면 원료를 확인하세요.",
      "goodWith": [
        "probiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "astaxanthin",
      "name": "아스타잔틴",
      "aliases": [
        "헤마토코쿠스",
        "Astaxanthin",
        "눈피로개선"
      ],
      "category": "기타",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "지용성이라 지방이 있는 식사 직후에 드세요.",
      "goodWith": [
        "lutein"
      ],
      "avoidWith": []
    },
    {
      "id": "bilberry",
      "name": "빌베리",
      "aliases": [
        "Bilberry",
        "빌베리추출물",
        "안토시아닌"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후 편한 시간에 드세요. 항응고제를 복용 중이면 의사·약사와 상담하세요.",
      "goodWith": [
        "lutein"
      ],
      "avoidWith": []
    },
    {
      "id": "gammalinolenic",
      "name": "감마리놀렌산",
      "aliases": [
        "달맞이꽃종자유",
        "보라지유",
        "GLA"
      ],
      "category": "지방산",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "지방산이라 식사 직후에 드세요.",
      "goodWith": [
        "vite"
      ],
      "avoidWith": []
    },
    {
      "id": "ginkgo",
      "name": "은행잎추출물",
      "aliases": [
        "Ginkgo Biloba",
        "징코",
        "기억력개선"
      ],
      "category": "식물추출물",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "속 불편을 줄이려면 식후에 드세요. 항응고제·항혈소판제를 복용 중이거나 수술 예정이면 반드시 의사·약사와 상담하세요.",
      "goodWith": [
        "phosphatidylserine"
      ],
      "avoidWith": []
    },
    {
      "id": "phosphatidylserine",
      "name": "포스파티딜세린",
      "aliases": [
        "PS",
        "브레인영양제",
        "인지력개선"
      ],
      "category": "기타",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "식사 직후에 드세요. 대두 유래 원료가 많아 대두 알레르기가 있으면 원료를 확인하세요.",
      "goodWith": [
        "ginkgo",
        "omega3"
      ],
      "avoidWith": []
    },
    {
      "id": "spirulina",
      "name": "스피루리나",
      "aliases": [
        "Spirulina",
        "해조류추출물",
        "항산화스피루리나"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "특유의 향이 있어 식후에 물과 함께 드세요. 신장 질환이 있으면 의사와 상담하세요.",
      "goodWith": [
        "zinc",
        "selenium"
      ],
      "avoidWith": []
    },
    {
      "id": "chlorella",
      "name": "클로렐라",
      "aliases": [
        "Chlorella",
        "엽록소",
        "피부건강"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "식후에 물과 함께 드세요. 비타민K가 들어 있어 와파린 복용 중이면 의사·약사와 상담하세요.",
      "goodWith": [
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "breweryeast",
      "name": "맥주효모",
      "aliases": [
        "Brewers Yeast",
        "모발영양제",
        "비오틴효모"
      ],
      "category": "기타",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "식후에 드시면 속이 편합니다. 통풍이 있으면 퓨린 성분 때문에 섭취 전 상담하세요.",
      "goodWith": [
        "biotin",
        "zinc"
      ],
      "avoidWith": []
    },
    {
      "id": "prebiotics",
      "name": "프리바이오틱스",
      "aliases": [
        "프락토올리고당",
        "FOS",
        "유산균먹이"
      ],
      "category": "유산균",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 2,
      "tip": "공복이나 식사와 함께 물에 타서 드세요. 처음엔 가스·더부룩함이 있을 수 있어 소량부터 시작하세요.",
      "goodWith": [
        "probiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "vaginalprobiotics",
      "name": "질건강유산균",
      "aliases": [
        "여성유산균",
        "리스펙타",
        "UREX"
      ],
      "category": "유산균",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 2,
      "tip": "유산균처럼 아침 공복에 물과 함께 먹는 경우가 많습니다. 제품 라벨의 섭취법을 따르세요.",
      "goodWith": [
        "prebiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "cranberry",
      "name": "크랜베리",
      "aliases": [
        "Cranberry",
        "방광건강",
        "파크랜"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "산도가 있어 속이 약하면 식후에 드세요. 신장 결석 이력이 있거나 와파린 복용 중이면 상담하세요.",
      "goodWith": [
        "vaginalprobiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "mctoil",
      "name": "MCT오일",
      "aliases": [
        "중쇄지방산",
        "키토제닉",
        "방탄커피오일"
      ],
      "category": "지방산",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": true,
      "order": 3,
      "tip": "처음엔 소량으로 시작해 음식이나 음료에 섞어 드세요. 한 번에 많이 먹으면 배가 불편할 수 있어요.",
      "goodWith": [
        "protein",
        "bcaa"
      ],
      "avoidWith": []
    },
    {
      "id": "bcaa",
      "name": "BCAA",
      "aliases": [
        "분지사슬아미노산",
        "근육회복",
        "류신"
      ],
      "category": "아미노산",
      "slot": "after_meal",
      "withFood": "any",
      "fatSoluble": false,
      "order": 5,
      "tip": "운동 전후나 운동 중에 물에 타서 먹는 경우가 많습니다. 신장 질환이 있으면 의사와 상담하세요.",
      "goodWith": [
        "protein",
        "creatine"
      ],
      "avoidWith": []
    },
    {
      "id": "protein",
      "name": "단백질",
      "aliases": [
        "단백질보충제",
        "WPI",
        "WPC",
        "프로틴"
      ],
      "category": "단백질",
      "slot": "after_meal",
      "withFood": "any",
      "fatSoluble": false,
      "order": 5,
      "tip": "식사로 부족할 때 간식처럼 또는 운동 후에 드세요. 간·신장 질환이 있으면 섭취 전 상담하세요.",
      "goodWith": [
        "bcaa",
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "creatine",
      "name": "크레아틴",
      "aliases": [
        "Creatine",
        "크레아틴모노하이드레이트",
        "근력강화"
      ],
      "category": "아미노산",
      "slot": "after_meal",
      "withFood": "any",
      "fatSoluble": false,
      "order": 5,
      "tip": "매일 비슷한 시간에 충분한 물과 함께 드세요. 신장 질환이 있으면 섭취하지 말고 의사와 상담하세요.",
      "goodWith": [
        "bcaa",
        "protein"
      ],
      "avoidWith": []
    },
    {
      "id": "carnitine",
      "name": "L-카르니틴",
      "aliases": [
        "L-Carnitine",
        "카르니틴타르트레이트",
        "지방연소"
      ],
      "category": "아미노산",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "운동하는 날은 운동 30분~1시간 전, 아니면 식후에 드세요. 갑상선 약을 복용 중이면 상담하세요.",
      "goodWith": [
        "coq10",
        "bcaa"
      ],
      "avoidWith": []
    },
    {
      "id": "chondroitin",
      "name": "콘드로이친",
      "aliases": [
        "콘드로이친황산",
        "상어연골",
        "소연골"
      ],
      "category": "기타",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후에 매일 꾸준히 드세요. 상어·소 등 원료가 다양하니 알레르기가 있으면 원료를 확인하세요.",
      "goodWith": [
        "glucosamine",
        "msm"
      ],
      "avoidWith": []
    },
    {
      "id": "resveratrol",
      "name": "레스베라트롤",
      "aliases": [
        "Resveratrol",
        "항노화",
        "폴리페놀"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": true,
      "order": 5,
      "tip": "식후에 드세요. 항응고제를 복용 중이거나 수술 예정이면 의사·약사와 상담하세요.",
      "goodWith": [
        "vitc",
        "vite"
      ],
      "avoidWith": []
    },
    {
      "id": "iodine",
      "name": "요오드",
      "aliases": [
        "Iodine",
        "미역추출물",
        "갑상선영양"
      ],
      "category": "미네랄",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "아침 식후에 드세요. 종합비타민·해조류로도 들어오니 중복에 주의하고, 갑상선 질환이 있으면 반드시 의사와 상담하세요.",
      "goodWith": [
        "selenium"
      ],
      "avoidWith": []
    },
    {
      "id": "chromium",
      "name": "크롬",
      "aliases": [
        "Chromium",
        "피콜리네이트",
        "혈당관리"
      ],
      "category": "미네랄",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후에 드세요. 당뇨약을 복용 중이면 혈당에 영향을 줄 수 있어 의사·약사와 상담하세요.",
      "goodWith": [
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "vitb12",
      "name": "비타민B12",
      "aliases": [
        "시아노코발라민",
        "메틸코발라민",
        "신경비타민"
      ],
      "category": "비타민",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 3,
      "tip": "아침 식후에 드세요. 수용성 비타민이라 매일 같은 시간에 꾸준히 먹는 것이 좋아요.",
      "goodWith": [
        "folate"
      ],
      "avoidWith": []
    },
    {
      "id": "vitb6",
      "name": "비타민B6",
      "aliases": [
        "피리독신",
        "Pyridoxine",
        "단백질대사"
      ],
      "category": "비타민",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 4,
      "tip": "식후에 드세요. 고용량을 오래 먹는 것은 피하고 라벨 섭취량을 지키세요.",
      "goodWith": [
        "magnesium",
        "vitb12"
      ],
      "avoidWith": []
    },
    {
      "id": "niacin",
      "name": "나이아신",
      "aliases": [
        "비타민B3",
        "니코틴산",
        "Niacin"
      ],
      "category": "비타민",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 4,
      "tip": "식후에 드세요. 얼굴이 붉어지고 화끈거릴 수 있으며, 간 질환이나 당뇨가 있으면 상담하세요.",
      "goodWith": [
        "vitb"
      ],
      "avoidWith": []
    },
    {
      "id": "pantothenic",
      "name": "판토텐산",
      "aliases": [
        "비타민B5",
        "여드름영양제",
        "부신피로"
      ],
      "category": "비타민",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 4,
      "tip": "수용성 비타민으로 식후에 드세요. 라벨 섭취량을 지키세요.",
      "goodWith": [
        "biotin",
        "vitc"
      ],
      "avoidWith": []
    },
    {
      "id": "enzyme",
      "name": "소화효소",
      "aliases": [
        "아밀라아제",
        "프로테아제",
        "곡물효소"
      ],
      "category": "기타",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 1,
      "tip": "식사 직전이나 식사 중·직후에 드세요. 위궤양 등 위장 질환이 있으면 상담하세요.",
      "goodWith": [
        "probiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "postbiotics",
      "name": "포스트바이오틱스",
      "aliases": [
        "유산균배양건조물",
        "4세대유산균"
      ],
      "category": "유산균",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 3,
      "tip": "유산균처럼 아침 공복에 먹는 경우가 많습니다. 제품 라벨의 섭취법을 따르세요.",
      "goodWith": [
        "probiotics"
      ],
      "avoidWith": []
    },
    {
      "id": "elastin",
      "name": "엘라스틴",
      "aliases": [
        "Elastin",
        "피부탄력",
        "데스모신"
      ],
      "category": "단백질",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후 편한 시간에 매일 같은 시간에 드세요.",
      "goodWith": [
        "collagen"
      ],
      "avoidWith": []
    },
    {
      "id": "manganese",
      "name": "망간",
      "aliases": [
        "Manganese",
        "뼈형성",
        "에너지대사"
      ],
      "category": "미네랄",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "식후에 드세요. 종합비타민에도 들어 있으니 라벨 섭취량을 넘지 않게 하세요.",
      "goodWith": [
        "calcium",
        "magnesium",
        "zinc"
      ],
      "avoidWith": []
    },
    {
      "id": "molybdenum",
      "name": "몰리브덴",
      "aliases": [
        "Molybdenum",
        "산화환원효소"
      ],
      "category": "미네랄",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "식후에 드세요. 종합비타민에도 들어 있으니 중복 섭취에 주의하세요.",
      "goodWith": [
        "vitb"
      ],
      "avoidWith": [
        {
          "id": "copper",
          "gapHours": 2,
          "reason": "고용량 몰리브덴은 구리의 배설을 촉진할 수 있음"
        }
      ]
    },
    {
      "id": "copper",
      "name": "구리",
      "aliases": [
        "Copper",
        "철분흡수보조"
      ],
      "category": "미네랄",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 6,
      "tip": "식후에 드세요. 아연을 오래 고용량으로 먹는 경우 구리 균형을 함께 확인하세요.",
      "goodWith": [
        "iron",
        "zinc"
      ],
      "avoidWith": [
        {
          "id": "zinc",
          "gapHours": 2,
          "reason": "아연과 구리는 흡수 경로가 겹쳐 시간 간격을 두는 것이 좋습니다."
        },
        {
          "id": "molybdenum",
          "gapHours": 2,
          "reason": "고용량 몰리브덴은 구리 흡수를 방해할 수 있습니다."
        }
      ]
    },
    {
      "id": "tartcherry",
      "name": "타트체리",
      "aliases": [
        "Tart Cherry",
        "멜라토닌체리",
        "숙면도움"
      ],
      "category": "식물추출물",
      "slot": "bedtime",
      "withFood": "any",
      "fatSoluble": false,
      "order": 3,
      "tip": "저녁이나 자기 1~2시간 전에 먹는 경우가 많습니다. 원액은 마신 뒤 물로 입을 헹구세요.",
      "goodWith": [
        "theanine",
        "magnesium"
      ],
      "avoidWith": []
    },
    {
      "id": "beet",
      "name": "비트추출물",
      "aliases": [
        "Beetroot",
        "레드비트",
        "혈압영양제"
      ],
      "category": "식물추출물",
      "slot": "after_breakfast",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "아침 식후나 운동 전에 드세요. 소변 색이 붉어질 수 있고, 신장 결석 이력이 있으면 상담하세요.",
      "goodWith": [
        "vitc",
        "iron"
      ],
      "avoidWith": []
    },
    {
      "id": "isoflavone",
      "name": "대두이소플라본",
      "aliases": [
        "Isoflavone",
        "식물성에스트로겐",
        "여성갱년기"
      ],
      "category": "식물추출물",
      "slot": "after_meal",
      "withFood": "after",
      "fatSoluble": false,
      "order": 5,
      "tip": "식후에 드세요. 유방암 등 호르몬 관련 질환이 있거나 호르몬제를 복용 중이면 반드시 의사와 상담하세요.",
      "goodWith": [
        "calcium",
        "vitd"
      ],
      "avoidWith": []
    },
    {
      "id": "colostrum",
      "name": "초유",
      "aliases": [
        "Colostrum",
        "초유단백질",
        "면역글로불린"
      ],
      "category": "단백질",
      "slot": "morning_empty",
      "withFood": "empty",
      "fatSoluble": false,
      "order": 4,
      "tip": "아침 공복에 먹는 경우가 많습니다. 우유 유래 원료라 우유 알레르기가 있으면 원료를 확인하세요.",
      "goodWith": [
        "probiotics",
        "lactoferrin"
      ],
      "avoidWith": []
    }
  ]
};
