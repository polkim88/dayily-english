// 한국 30~40대 직장인을 위한 영어 학습 콘텐츠 (총 24개)
// level: 하 / 중 / 상, durationSec: 낭독 기준 예상 시간(초)

const englishContent = {
  listening: [
    {
      id: "L01",
      scene: "일상",
      title: "아침 출근 준비",
      level: "하",
      durationSec: 20,
      script:
        "Good morning! I woke up at six thirty today, which is a bit early for me. I made a cup of coffee and checked the weather. It's going to be cold and windy, so I'm wearing my thick coat. I usually take the subway to work, but today I might take the bus because it stops right in front of my office.",
      translation:
        "좋은 아침이에요! 오늘은 6시 30분에 일어났는데, 저한테는 좀 이른 시간이에요. 커피를 한 잔 내리고 날씨를 확인했죠. 오늘은 춥고 바람이 불 예정이라서 두꺼운 코트를 입고 있어요. 보통은 지하철로 출근하지만, 오늘은 사무실 바로 앞에 서는 버스를 탈지도 몰라요."
    },
    {
      id: "L02",
      scene: "여행",
      title: "공항 체크인",
      level: "하",
      durationSec: 20,
      script:
        "Hello. I'd like to check in for the flight to Bangkok. Here's my passport. I booked an aisle seat, but I'd love a window seat if one is available. I have one suitcase to check and a small backpack to carry on. Also, could you tell me which gate the flight leaves from?",
      translation:
        "안녕하세요. 방콕행 항공편 체크인하려고 합니다. 여권 여기 있어요. 통로 쪽 좌석으로 예약했는데, 가능하면 창가 좌석이면 좋겠어요. 부칠 캐리어 하나와 기내에 들고 탈 작은 배낭이 하나 있어요. 그리고 몇 번 게이트에서 출발하는지도 알려주시겠어요?"
    },
    {
      id: "L03",
      scene: "직장",
      title: "회의 변경 음성 메시지",
      level: "하",
      durationSec: 25,
      script:
        "Hi Jina, this is Minho from the sales team. I'm calling about tomorrow's meeting. It was moved from ten o'clock to eleven thirty, and the room has changed too. We'll be in Meeting Room B on the third floor. Please bring the updated report. If you have any questions, call me back at extension two-four-one-five. Thanks!",
      translation:
        "지나 씨, 영업팀 민호예요. 내일 회의 건으로 전화드렸어요. 회의가 10시에서 11시 30분으로 옮겨졌고, 장소도 바뀌었어요. 3층 B 회의실에서 진행할 거예요. 업데이트된 보고서를 가져와 주세요. 궁금한 점 있으면 내선 2415번으로 다시 전화 주세요. 고마워요!"
    },
    {
      id: "L04",
      scene: "일상",
      title: "집밥 생활",
      level: "중",
      durationSec: 30,
      script:
        "I've been trying to cook at home more often lately because eating out is getting so expensive. On weekends, I prepare meals for the whole week and keep them in the fridge. It saves a lot of money, and it's healthier, too. The only problem is that I get tired of eating the same thing every day, so I'm looking for new recipes.",
      translation:
        "요즘 외식비가 너무 비싸져서 집에서 요리를 더 자주 하려고 노력하고 있어요. 주말에 일주일 치 식사를 미리 준비해서 냉장고에 넣어 둬요. 돈도 많이 아끼고 건강에도 더 좋죠. 문제는 매일 같은 걸 먹다 보니 질린다는 거예요. 그래서 새로운 레시피를 찾고 있어요."
    },
    {
      id: "L05",
      scene: "직장",
      title: "프로젝트 진행 보고",
      level: "중",
      durationSec: 30,
      script:
        "Let me give you a quick update on the project. We finished the design phase last week, and the development team has already started working on it. However, we're running about three days behind schedule because the client asked for a few last-minute changes. I don't think it will affect the final deadline, but I'll keep you posted if anything changes.",
      translation:
        "프로젝트 진행 상황을 간단히 말씀드릴게요. 지난주에 디자인 단계를 마쳤고, 개발팀이 이미 작업을 시작했습니다. 다만 고객사가 막판에 몇 가지 수정을 요청해서 일정이 3일 정도 늦어지고 있어요. 최종 마감에는 영향이 없을 것 같지만, 변동이 생기면 계속 공유드리겠습니다."
    },
    {
      id: "L06",
      scene: "여행",
      title: "호텔 에어컨 문제",
      level: "중",
      durationSec: 35,
      script:
        "Excuse me, I'm staying in room 512, and the air conditioner isn't working properly. It's blowing warm air even though I set it to the lowest temperature. I called the front desk earlier, but nobody came. Could you send someone to check it, or move me to a different room? I'm going out for dinner now, so I'd appreciate it if it could be fixed by the time I'm back around nine.",
      translation:
        "실례합니다, 512호에 묵고 있는데 에어컨이 제대로 작동하지 않아요. 가장 낮은 온도로 맞췄는데도 따뜻한 바람이 나와요. 아까 프론트에 전화했는데 아무도 오지 않았어요. 사람을 보내서 점검해 주시거나 다른 방으로 옮겨 주실 수 있나요? 지금 저녁 먹으러 나가는데, 9시쯤 돌아올 때까지 해결해 주시면 감사하겠습니다."
    },
    {
      id: "L07",
      scene: "직장",
      title: "예산 삭감 설득",
      level: "상",
      durationSec: 40,
      script:
        "I understand your concerns about the budget, and I appreciate your being upfront about it. That said, I'd like to point out that cutting the training program now could end up costing us more in the long run. Turnover has already increased by eight percent this year. What if we scaled it back to a pilot program for one quarter and then evaluated the results before making a final decision?",
      translation:
        "예산에 대한 우려는 이해하고, 솔직하게 말씀해 주셔서 감사합니다. 다만 지금 교육 프로그램을 없애면 장기적으로 오히려 더 큰 비용이 들 수 있다는 점을 짚고 싶습니다. 올해 이직률이 이미 8퍼센트 올랐거든요. 한 분기 동안 시범 프로그램으로 규모를 줄여 운영하고, 결과를 평가한 뒤에 최종 결정을 내리는 건 어떨까요?"
    },
    {
      id: "L08",
      scene: "일상",
      title: "번아웃과 경계 세우기",
      level: "상",
      durationSec: 40,
      script:
        "These days, a lot of people my age talk about burnout. We're expected to perform at work, take care of our kids, and still make time for ourselves, which is honestly unrealistic. Lately I've been trying to set boundaries, like not checking emails after seven. It was uncomfortable at first, but I've noticed I'm far more focused during the day, and I actually enjoy my evenings again.",
      translation:
        "요즘 제 또래 사람들은 번아웃 이야기를 많이 해요. 직장에서 성과도 내고, 아이도 돌보고, 그러면서 나를 위한 시간까지 만들라고 하는데, 솔직히 비현실적이죠. 저는 최근에 7시 이후에는 이메일을 확인하지 않는 식으로 선을 긋기 시작했어요. 처음엔 불편했지만, 낮에 훨씬 더 집중하게 됐고 저녁 시간도 다시 즐기게 됐어요."
    }
  ],

  sentence: [
    {
      id: "S01",
      sentence: "I was wondering if you could help me with this.",
      translation: "혹시 이것 좀 도와주실 수 있을까요?",
      grammarPoint:
        "I was wondering if + 절: 과거진행형을 써서 부탁을 훨씬 정중하게 표현해요.",
      extra: {
        sentence: "I was wondering if we could reschedule the meeting.",
        translation: "혹시 회의 일정을 다시 잡을 수 있을까요?"
      }
    },
    {
      id: "S02",
      sentence: "It turns out that the deadline was extended.",
      translation: "알고 보니 마감이 연장됐더라고요.",
      grammarPoint:
        "It turns out (that) + 절: 예상과 달리 '알고 보니 ~였다'고 할 때 써요.",
      extra: {
        sentence: "It turns out that he already knew about it.",
        translation: "알고 보니 그는 이미 그 일을 알고 있었어요."
      }
    },
    {
      id: "S03",
      sentence: "I'm supposed to meet a client at three.",
      translation: "3시에 고객을 만나기로 되어 있어요.",
      grammarPoint:
        "be supposed to + 동사원형: 예정·의무를 나타내고, 부정형은 '~하면 안 된다'는 뜻이 돼요.",
      extra: {
        sentence: "You're not supposed to park here.",
        translation: "여기에 주차하시면 안 돼요."
      }
    },
    {
      id: "S04",
      sentence: "Would you mind if I opened the window?",
      translation: "창문 좀 열어도 괜찮을까요?",
      grammarPoint:
        "Would you mind if + 주어 + 과거형: 허락을 구하는 정중한 표현이고, 허락은 'Not at all.'로 답해요.",
      extra: {
        sentence: "Would you mind if I sat here?",
        translation: "여기 앉아도 될까요?"
      }
    },
    {
      id: "S05",
      sentence: "I'm thinking of taking a few days off.",
      translation: "며칠 쉴까 생각 중이에요.",
      grammarPoint:
        "be thinking of + -ing: 아직 확정하지 않은 계획을 말할 때 써요.",
      extra: {
        sentence: "She's thinking of changing jobs next year.",
        translation: "그녀는 내년에 이직할까 생각 중이에요."
      }
    },
    {
      id: "S06",
      sentence: "The sooner, the better.",
      translation: "빠르면 빠를수록 좋아요.",
      grammarPoint:
        "the + 비교급, the + 비교급: '~할수록 더 ~하다'는 비례 표현이에요.",
      extra: {
        sentence: "The more you practice, the more confident you become.",
        translation: "연습할수록 더 자신감이 생겨요."
      }
    },
    {
      id: "S07",
      sentence: "I can't help but feel nervous before presentations.",
      translation: "발표 전에는 긴장되는 걸 어쩔 수 없어요.",
      grammarPoint:
        "can't help but + 동사원형: '~하지 않을 수 없다'는 뜻이고, can't help -ing와 같은 의미예요.",
      extra: {
        sentence: "I can't help but laugh when I see that video.",
        translation: "그 영상을 보면 웃음이 나오는 걸 참을 수 없어요."
      }
    },
    {
      id: "S08",
      sentence: "By the time I got to the station, the train had already left.",
      translation: "내가 역에 도착했을 때는 이미 기차가 떠난 뒤였어요.",
      grammarPoint:
        "By the time + 과거 시제, 과거완료(had + p.p.): 기준 시점보다 먼저 끝난 일을 말해요.",
      extra: {
        sentence: "By the time we finished, it was already midnight.",
        translation: "우리가 끝냈을 때는 이미 자정이었어요."
      }
    }
  ],

  conversation: [
    {
      id: "C01",
      scene: "카페",
      lines: [
        {
          speaker: "A",
          en: "Hi, can I get a medium iced americano and a blueberry muffin?",
          ko: "안녕하세요, 아이스 아메리카노 미디엄 한 잔이랑 블루베리 머핀 하나 주세요."
        },
        {
          speaker: "B",
          en: "Sure. For here or to go?",
          ko: "네. 드시고 가세요, 가져가세요?"
        },
        {
          speaker: "A",
          en: "To go, please. And could you add an extra shot?",
          ko: "가져갈게요. 샷 추가도 해주실 수 있나요?"
        },
        {
          speaker: "B",
          en: "No problem. That'll be 7,500 won.",
          ko: "그럼요. 7,500원입니다."
        }
      ]
    },
    {
      id: "C02",
      scene: "회의",
      lines: [
        {
          speaker: "A",
          en: "Does anyone have anything to add before we wrap up?",
          ko: "마무리하기 전에 덧붙일 말씀 있으신가요?"
        },
        {
          speaker: "B",
          en: "Yes, I'd like to go back to the timeline. Is the end of March realistic?",
          ko: "네, 일정 얘기로 다시 돌아가고 싶은데요. 3월 말이 현실적일까요?"
        },
        {
          speaker: "A",
          en: "Good point. We might need to push it back by a week.",
          ko: "좋은 지적이에요. 일주일 정도 미뤄야 할 수도 있겠네요."
        },
        {
          speaker: "B",
          en: "Let's confirm with the dev team and send out the revised schedule by Friday.",
          ko: "개발팀에 확인하고 금요일까지 수정된 일정을 공유하죠."
        }
      ]
    },
    {
      id: "C03",
      scene: "식당",
      lines: [
        {
          speaker: "A",
          en: "Excuse me, we're ready to order.",
          ko: "저기요, 주문할게요."
        },
        {
          speaker: "B",
          en: "Of course. What would you like?",
          ko: "네, 무엇으로 하시겠어요?"
        },
        {
          speaker: "A",
          en: "I'll have the grilled salmon, and she'll have the mushroom pasta. Is the pasta spicy?",
          ko: "저는 연어구이, 이쪽은 버섯 파스타로 할게요. 파스타는 매운가요?"
        },
        {
          speaker: "B",
          en: "Not at all, but I can make it spicy if you'd like.",
          ko: "전혀 안 맵지만, 원하시면 맵게 해드릴 수 있어요."
        }
      ]
    },
    {
      id: "C04",
      scene: "택시",
      lines: [
        {
          speaker: "A",
          en: "Could you take me to Gangnam Station, please?",
          ko: "강남역으로 가 주시겠어요?"
        },
        {
          speaker: "B",
          en: "Sure. Do you want me to take the highway?",
          ko: "네. 고속도로로 갈까요?"
        },
        {
          speaker: "A",
          en: "Whichever is faster. I have to be there by six.",
          ko: "더 빠른 쪽으로요. 6시까지 가야 해요."
        },
        {
          speaker: "B",
          en: "Then the highway. We should get there in about 25 minutes.",
          ko: "그럼 고속도로로 갈게요. 25분쯤 걸릴 거예요."
        }
      ]
    },
    {
      id: "C05",
      scene: "병원",
      lines: [
        {
          speaker: "A",
          en: "What seems to be the problem?",
          ko: "어디가 불편하세요?"
        },
        {
          speaker: "B",
          en: "I've had a sore throat and a fever since Monday.",
          ko: "월요일부터 목이 아프고 열이 있어요."
        },
        {
          speaker: "A",
          en: "Let me take a look. Open wide, please.",
          ko: "한번 볼게요. 입을 크게 벌려 주세요."
        },
        {
          speaker: "B",
          en: "Is it serious, doctor?",
          ko: "심각한가요, 선생님?"
        }
      ]
    },
    {
      id: "C06",
      scene: "약국",
      lines: [
        {
          speaker: "A",
          en: "Do you have anything for a headache?",
          ko: "두통에 먹을 만한 약 있나요?"
        },
        {
          speaker: "B",
          en: "Yes, this one works well. Do you have any allergies?",
          ko: "네, 이게 잘 들어요. 알레르기 있으세요?"
        },
        {
          speaker: "A",
          en: "No, but I have a sensitive stomach.",
          ko: "아니요, 그런데 속이 예민해요."
        },
        {
          speaker: "B",
          en: "Then take it after a meal, with plenty of water.",
          ko: "그럼 식후에 물을 충분히 마시고 드세요."
        }
      ]
    },
    {
      id: "C07",
      scene: "매장 반품",
      lines: [
        {
          speaker: "A",
          en: "Hi, I'd like to return this jacket. It doesn't fit.",
          ko: "안녕하세요, 이 재킷 반품하고 싶어요. 사이즈가 안 맞아서요."
        },
        {
          speaker: "B",
          en: "Do you have the receipt?",
          ko: "영수증 갖고 계세요?"
        },
        {
          speaker: "A",
          en: "Yes, here it is. I bought it last week.",
          ko: "네, 여기요. 지난주에 샀어요."
        },
        {
          speaker: "B",
          en: "Great. Would you like a refund or an exchange?",
          ko: "좋아요. 환불해 드릴까요, 교환해 드릴까요?"
        }
      ]
    },
    {
      id: "C08",
      scene: "동료와 점심",
      lines: [
        {
          speaker: "A",
          en: "Do you have plans for lunch?",
          ko: "점심 약속 있어요?"
        },
        {
          speaker: "B",
          en: "Not yet. Do you want to grab something?",
          ko: "아직요. 뭐 먹으러 갈래요?"
        },
        {
          speaker: "A",
          en: "Sure. How about the new Thai place downstairs?",
          ko: "좋아요. 아래층에 새로 생긴 태국 식당 어때요?"
        },
        {
          speaker: "B",
          en: "Sounds good. Let's go before the lunch rush.",
          ko: "좋아요. 점심 피크 전에 가요."
        }
      ]
    }
  ]
};

// 사용 예시
// ES 모듈:   export default englishContent;
// CommonJS:  module.exports = englishContent;
