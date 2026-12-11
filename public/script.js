const recipes = [
    // --- 한식 (Korean) ---
    {
        id: 1,
        target: "전체",
        category: "한식",
        title: "돼지고기 김치찌개",
        img: "images/김치찌개.png",
        difficulty: 1,
        popularity: 99,
        time: "30분",
        desc: "진하게 우러난 돼지고기와 잘 익은 김치의 환상 조합",
        reason: "한국인이 가장 사랑하는 찌개 중 하나로 실패 확률이 매우 낮습니다.",
        ingredients: ["김치", "돼지고기", "두부", "대파", "양파", "다진마늘", "고춧가루", "국간장", "멸치육수"],
        steps: [
            { text: "김치는 먹기 좋은 크기로 자르고 돼지고기는 한입 크기로 준비합니다.", img: "" },
            { text: "냄비에 참기름을 두르고 돼지고기를 중불에서 볶습니다.", img: "" },
            { text: "고기가 익기 시작하면 김치를 넣고 4~5분 정도 함께 볶습니다.", img: "" },
            { text: "멸치육수를 붓고 끓기 시작하면 다진마늘과 국간장을 넣습니다.", img: "" },
            { text: "중약불에서 15분 정도 푹 끓여 깊은 맛을 냅니다.", img: "" },
            { text: "두부와 양파를 넣고 5분간 더 끓입니다.", img: "" },
            { text: "마지막으로 대파와 고춧가루를 넣고 2분 더 끓여 완성합니다.", img: "" }
        ]
    },
    {
        id: 2,
        target: "전체",
        category: "한식",
        title: "된장찌개",
        img: "images/된장찌개.jpg",
        difficulty: 1,
        popularity: 94,
        time: "25분",
        desc: "구수한 된장 향이 가득한 집밥 대표 찌개",
        reason: "냉장고 속 다양한 채소를 활용하기 좋은 만능 찌개입니다.",
        ingredients: ["된장", "두부", "애호박", "양파", "다진마늘", "감자", "청양고추", "멸치육수"],
        steps: [
            { text: "멸치와 다시마로 육수를 준비합니다.", img: "" },
            { text: "감자와 양파를 먹기 좋은 크기로 썰어줍니다.", img: "" },
            { text: "끓는 육수에 된장을 체에 풀어 넣습니다.", img: "" },
            { text: "감자를 먼저 넣고 5분 정도 끓입니다.", img: "" },
            { text: "애호박과 양파를 넣고 중불에서 끓입니다.", img: "" },
            { text: "다진마늘을 넣어 풍미를 더합니다.", img: "" },
            { text: "두부를 넣고 5분 정도 더 끓입니다.", img: "" },
            { text: "청양고추를 넣고 한소끔 끓여 마무리합니다.", img: "" }
        ]
    },
    {
        id: 3,
        target: "아이 가정",
        category: "한식",
        title: "간장 찜닭",
        img: "images/간장찜닭.jpg",
        difficulty: 2,
        popularity: 95,
        time: "45분",
        desc: "달콤짭짤한 양념이 잘 배어든 가족 인기 메뉴",
        reason: "맵지 않아 아이들과 함께 즐기기 좋은 닭요리입니다.",
        ingredients: ["닭고기", "감자", "당근", "간장", "양파", "대파", "당면", "설탕", "다진마늘", "후추"],
        steps: [
            { text: "닭고기는 깨끗이 씻어 물기를 제거합니다.", img: "" },
            { text: "감자와 당근은 큼직하게 썰어 준비합니다.", img: "" },
            { text: "간장, 설탕, 다진마늘을 섞어 양념장을 만듭니다.", img: "" },
            { text: "냄비에 닭고기와 양념장을 넣고 10분 정도 끓입니다.", img: "" },
            { text: "감자와 당근을 넣고 중불에서 졸입니다.", img: "" },
            { text: "양파와 대파를 넣고 10분 정도 더 끓입니다.", img: "" },
            { text: "불린 당면을 넣고 국물을 흡수시킵니다.", img: "" },
            { text: "후추를 살짝 뿌린 뒤 국물이 자작해지면 완성합니다.", img: "" }
        ]
    },
    {
        id: 4,
        target: "1인 가구",
        category: "한식",
        title: "스팸 계란 볶음밥",
        img: "images/스팸계란볶음밥.jpg",
        difficulty: 1,
        popularity: 92,
        time: "15분",
        desc: "짭조름한 스팸과 고소한 계란이 어우러진 자취생 필수 메뉴",
        reason: "짧은 시간 안에 든든한 한 끼를 만들 수 있습니다.",
        ingredients: ["스팸", "달걀", "대파", "찬밥", "식용유", "간장", "후추"],
        steps: [
            { text: "스팸은 작은 깍둑썰기, 대파는 송송 썰어 준비합니다.", img: "" },
            { text: "팬에 식용유를 두르고 대파를 볶아 파기름을 냅니다.", img: "" },
            { text: "스팸을 넣고 노릇하게 볶습니다.", img: "" },
            { text: "달걀을 풀어 넣고 스크램블처럼 익혀줍니다.", img: "" },
            { text: "찬밥을 넣고 덩어리를 풀어가며 볶습니다.", img: "" },
            { text: "간장을 팬 가장자리에 둘러 불향을 냅니다.", img: "" },
            { text: "후추를 뿌리고 골고루 섞은 뒤 완성합니다.", img: "" }
        ]
    },
    {
        id: 5,
        target: "부모님",
        category: "한식",
        title: "소고기 미역국",
        img: "images/소고기미역국.jpg",
        difficulty: 1,
        popularity: 96,
        time: "35분",
        desc: "깊고 진한 국물이 매력적인 영양 만점 미역국",
        reason: "부모님 건강식이나 생일상에 잘 어울립니다.",
        ingredients: ["미역", "소고기", "참기름", "국간장", "다진마늘", "소금", "물"],
        steps: [
            { text: "미역을 찬물에 15분 정도 불린 뒤 물기를 제거합니다.", img: "" },
            { text: "냄비에 참기름을 두르고 소고기를 볶습니다.", img: "" },
            { text: "불린 미역을 넣고 함께 볶아 향을 냅니다.", img: "" },
            { text: "물을 붓고 강불에서 끓입니다.", img: "" },
            { text: "끓기 시작하면 국간장과 다진마늘을 넣습니다.", img: "" },
            { text: "중약불로 줄여 20분 이상 푹 끓입니다.", img: "" },
            { text: "소금으로 간을 맞추고 완성합니다.", img: "" }
        ]
    },
    {
        id: 6,
        target: "전체",
        category: "한식",
        title: "제육볶음",
        img: "images/제육볶음.jpg",
        difficulty: 2,
        popularity: 98,
        time: "30분",
        desc: "매콤달콤한 양념이 일품인 국민 반찬",
        reason: "밥반찬과 술안주 모두 가능한 만능 메뉴입니다.",
        ingredients: ["돼지고기", "양파", "대파", "고추장", "고춧가루", "간장", "설탕", "다진마늘", "참기름"],
        steps: [
            { text: "돼지고기를 먹기 좋은 크기로 썰어 준비합니다.", img: "" },
            { text: "고추장, 고춧가루, 간장, 설탕, 마늘을 섞어 양념장을 만듭니다.", img: "" },
            { text: "고기를 양념장에 20분 정도 재워둡니다.", img: "" },
            { text: "팬을 달군 뒤 양념된 고기를 볶기 시작합니다.", img: "" },
            { text: "고기가 반쯤 익으면 양파를 넣습니다.", img: "" },
            { text: "대파를 넣고 강불에서 빠르게 볶아 불맛을 냅니다.", img: "" },
            { text: "마지막에 참기름을 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 7,
        target: "아이 가정",
        category: "한식",
        title: "뚝배기 불고기",
        img: "images/뚝배기불고기.jpg",
        difficulty: 2,
        popularity: 91,
        time: "25분",
        desc: "달콤한 국물과 부드러운 고기가 매력적인 불고기",
        reason: "아이들도 부담 없이 먹을 수 있습니다.",
        ingredients: ["소고기", "팽이버섯", "당면", "간장", "양파", "설탕", "대파", "다진마늘"],
        steps: [
            { text: "당면은 미리 물에 불려둡니다.", img: "" },
            { text: "간장, 설탕, 마늘을 섞어 양념장을 만듭니다.", img: "" },
            { text: "소고기를 양념장에 15분 정도 재웁니다.", img: "" },
            { text: "뚝배기에 양파를 깔고 고기를 올립니다.", img: "" },
            { text: "팽이버섯과 당면을 올립니다.", img: "" },
            { text: "육수를 자작하게 붓고 끓입니다.", img: "" },
            { text: "대파를 넣고 한소끔 끓이면 완성입니다.", img: "" }
        ]
    },
    {
        id: 8,
        target: "부모님",
        category: "한식",
        title: "버섯 두부 전골",
        img: "images/버섯두부전골.jpg",
        difficulty: 2,
        popularity: 88,
        time: "35분",
        desc: "담백하고 깔끔한 국물이 특징인 건강식 전골",
        reason: "칼로리가 낮고 영양이 풍부합니다.",
        ingredients: ["두부", "팽이버섯", "표고버섯", "느타리버섯", "대파", "양파", "국간장", "멸치육수"],
        steps: [
            { text: "두부와 버섯을 먹기 좋은 크기로 손질합니다.", img: "" },
            { text: "전골냄비에 재료를 보기 좋게 담습니다.", img: "" },
            { text: "멸치육수를 부어줍니다.", img: "" },
            { text: "국간장으로 기본 간을 합니다.", img: "" },
            { text: "강불에서 끓이다가 중불로 줄입니다.", img: "" },
            { text: "버섯 향이 충분히 우러날 때까지 끓입니다.", img: "" },
            { text: "대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 9,
        target: "1인 가구",
        category: "한식",
        title: "참치 김치볶음밥",
        img: "images/참치김치볶음밥.jpg",
        difficulty: 1,
        popularity: 97,
        time: "15분",
        desc: "김치와 참치의 조합이 환상적인 볶음밥",
        reason: "냉장고에 있는 재료만으로 쉽게 만들 수 있습니다.",
        ingredients: ["김치", "참치캔", "찬밥", "설탕", "대파", "달걀", "참기름"],
        steps: [
            { text: "김치를 잘게 썰고 대파를 준비합니다.", img: "" },
            { text: "참치 기름으로 대파를 볶아 파기름을 냅니다.", img: "" },
            { text: "김치를 넣고 충분히 볶아 신맛을 줄입니다.", img: "" },
            { text: "참치를 넣고 함께 볶습니다.", img: "" },
            { text: "찬밥을 넣고 골고루 섞습니다.", img: "" },
            { text: "설탕을 약간 넣어 감칠맛을 살립니다.", img: "" },
            { text: "참기름을 둘러 마무리합니다.", img: "" },
            { text: "기호에 따라 계란후라이를 올려 완성합니다.", img: "" }
        ]
    },

    // --- 일식 (Japanese) ---
    {
        id: 10,
        target: "1인 가구",
        category: "일식",
        title: "규동 (소고기 덮밥)",
        img: "images/규동.jpg",
        difficulty: 1,
        popularity: 89,
        time: "20분",
        desc: "달콤짭짤한 일본식 소고기 덮밥",
        reason: "간단한 재료로 일본 식당 느낌을 낼 수 있습니다.",
        ingredients: ["소고기", "양파", "간장", "설탕", "달걀", "맛술", "밥", "대파"],
        steps: [
            { text: "양파를 얇게 채 썰어 준비합니다.", img: "" },
            { text: "냄비에 간장, 설탕, 맛술, 물을 넣고 끓입니다.", img: "" },
            { text: "양파를 넣고 부드러워질 때까지 익힙니다.", img: "" },
            { text: "소고기를 넣고 중불에서 익힙니다.", img: "" },
            { text: "고기가 익으면 달걀을 살짝 풀어 넣습니다.", img: "" },
            { text: "밥 위에 올리고 대파를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 11,
        target: "아이 가정",
        category: "일식",
        title: "수제 돈카츠",
        img: "images/수제돈카츠.jpg",
        difficulty: 3,
        popularity: 93,
        time: "40분",
        desc: "겉은 바삭하고 속은 촉촉한 정통 돈카츠",
        reason: "아이들이 가장 좋아하는 대표 외식 메뉴입니다.",
        ingredients: ["돼지고기", "빵가루", "밀가루", "달걀", "소금", "후추", "식용유"],
        steps: [
            { text: "돼지고기를 두드려 부드럽게 만듭니다.", img: "" },
            { text: "소금과 후추로 밑간을 합니다.", img: "" },
            { text: "밀가루를 골고루 묻힙니다.", img: "" },
            { text: "달걀물을 입혀줍니다.", img: "" },
            { text: "빵가루를 꼼꼼히 묻힙니다.", img: "" },
            { text: "170도 기름에서 노릇하게 튀깁니다.", img: "" },
            { text: "먹기 좋게 썰어 소스와 함께 제공합니다.", img: "" }
        ]
    },
    {
        id: 12,
        target: "전체",
        category: "일식",
        title: "밀푀유나베",
        img: "images/밀푀유나베.jpg",
        difficulty: 2,
        popularity: 97,
        time: "35분",
        desc: "배추와 소고기를 층층이 쌓은 전골",
        reason: "비주얼과 맛을 모두 만족시키는 손님 초대 요리입니다.",
        ingredients: ["소고기", "배추", "깻잎", "숙주", "표고버섯", "멸치육수", "대파"],
        steps: [
            { text: "배추와 깻잎, 소고기를 겹겹이 쌓습니다.", img: "" },
            { text: "먹기 좋은 크기로 잘라 냄비에 세워 담습니다.", img: "" },
            { text: "가운데에 버섯과 숙주를 채웁니다.", img: "" },
            { text: "육수를 붓고 강불에서 끓입니다.", img: "" },
            { text: "끓기 시작하면 중불로 줄입니다.", img: "" },
            { text: "고기가 완전히 익으면 대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 13,
        target: "1인 가구",
        category: "일식",
        title: "가츠동 (돈까스 덮밥)",
        img: "images/가츠동.jpg",
        difficulty: 2,
        popularity: 86,
        time: "20분",
        desc: "돈까스와 계란이 어우러진 일본식 덮밥",
        reason: "남은 돈까스를 활용하기 좋은 메뉴입니다.",
        ingredients: ["돈까스", "양파", "달걀", "간장", "설탕", "밥", "대파"],
        steps: [
            { text: "양파를 채 썰어 준비합니다.", img: "" },
            { text: "간장과 설탕으로 소스를 만듭니다.", img: "" },
            { text: "양파를 소스에 넣고 끓입니다.", img: "" },
            { text: "돈까스를 썰어 올립니다.", img: "" },
            { text: "풀어놓은 달걀을 둘러줍니다.", img: "" },
            { text: "뚜껑을 덮고 살짝 익힙니다.", img: "" },
            { text: "밥 위에 올리고 대파를 뿌립니다.", img: "" }
        ]
    },
    {
        id: 14,
        target: "부모님",
        category: "일식",
        title: "삼치 데리야끼 구이",
        img: "images/삼치데리야끼구이.jpg",
        difficulty: 2,
        popularity: 85,
        time: "25분",
        desc: "달콤한 데리야끼 소스를 입힌 생선구이",
        reason: "부드러운 식감으로 부모님이 드시기 좋습니다.",
        ingredients: ["삼치", "간장", "맛술", "올리고당", "생강", "후추"],
        steps: [
            { text: "삼치의 물기를 제거합니다.", img: "" },
            { text: "간장, 맛술, 올리고당을 섞어 소스를 만듭니다.", img: "" },
            { text: "팬에서 삼치를 앞뒤로 굽습니다.", img: "" },
            { text: "겉면이 익으면 소스를 붓습니다.", img: "" },
            { text: "중약불에서 소스를 끼얹어가며 졸입니다.", img: "" },
            { text: "윤기가 돌면 접시에 담아 완성합니다.", img: "" }
        ]
    },
    {
        id: 15,
        target: "전체",
        category: "일식",
        title: "야끼소바",
        img: "images/야끼소바.jpg",
        difficulty: 2,
        popularity: 88,
        time: "20분",
        desc: "일본식 볶음면의 대표 메뉴",
        reason: "냉장고 속 자투리 채소 활용에 좋습니다.",
        ingredients: ["우동면", "양배추", "돼지고기", "굴소스", "양파", "당근", "대파"],
        steps: [
            { text: "양배추와 양파, 당근을 채 썹니다.", img: "" },
            { text: "팬에 돼지고기를 먼저 볶습니다.", img: "" },
            { text: "채소를 넣고 숨이 죽을 때까지 볶습니다.", img: "" },
            { text: "면을 넣고 함께 볶습니다.", img: "" },
            { text: "굴소스를 넣고 골고루 버무립니다.", img: "" },
            { text: "대파를 넣어 향을 더합니다.", img: "" },
            { text: "접시에 담아 가쓰오부시를 올리면 더욱 맛있습니다.", img: "" }
        ]
    },

    // --- 중식 (Chinese) ---
    {
        id: 16,
        target: "전체",
        category: "중식",
        title: "짜장라면 고급화 (짜계치)",
        img: "images/짜계치.jpg",
        difficulty: 1,
        popularity: 95,
        time: "7분",
        desc: "짜장라면에 계란과 치즈를 더한 초간단 별미",
        reason: "간단한 재료만 추가해도 훨씬 풍부한 맛을 냅니다.",
        ingredients: ["짜장라면", "달걀", "체다치즈", "대파", "참기름"],
        steps: [
            { text: "물을 끓여 면과 건더기 스프를 넣습니다.", img: "" },
            { text: "면이 익으면 물을 조금 남기고 따라냅니다.", img: "" },
            { text: "짜장 스프를 넣고 골고루 비벼줍니다.", img: "" },
            { text: "반숙 계란후라이를 준비합니다.", img: "" },
            { text: "치즈를 올리고 잔열로 녹입니다.", img: "" },
            { text: "대파와 참기름을 살짝 더해 마무리합니다.", img: "" }
        ]
    },
    {
        id: 17,
        target: "부모님",
        category: "중식",
        title: "해물 누룽지탕",
        img: "images/해물누룽지탕.jpg",
        difficulty: 3,
        popularity: 89,
        time: "40분",
        desc: "바삭한 누룽지와 해물 소스가 어우러진 고급 요리",
        reason: "특별한 날 대접 요리로 손색이 없습니다.",
        ingredients: ["누룽지", "오징어", "새우", "청경채", "양파", "당근", "전분물", "굴소스"],
        steps: [
            { text: "오징어와 새우를 손질합니다.", img: "" },
            { text: "양파와 당근, 청경채를 썰어 준비합니다.", img: "" },
            { text: "팬에 해물과 채소를 볶습니다.", img: "" },
            { text: "굴소스와 물을 넣고 끓입니다.", img: "" },
            { text: "전분물을 넣어 농도를 맞춥니다.", img: "" },
            { text: "누룽지를 바삭하게 튀기거나 구워 준비합니다.", img: "" },
            { text: "먹기 직전에 해물 소스를 누룽지 위에 붓습니다.", img: "" }
        ]
    },
    {
        id: 18,
        target: "전체",
        category: "중식",
        title: "마파두부",
        img: "images/마파두부.jpg",
        difficulty: 2,
        popularity: 91,
        time: "25분",
        desc: "매콤하고 부드러운 두부 요리",
        reason: "밥 위에 올려 먹기 좋은 중식 대표 메뉴입니다.",
        ingredients: ["두부", "다진돼지고기", "두반장", "대파", "다진마늘", "고춧가루", "전분물", "참기름"],
        steps: [
            { text: "두부를 깍둑썰기해 준비합니다.", img: "" },
            { text: "팬에 대파와 마늘을 볶아 향을 냅니다.", img: "" },
            { text: "다진 돼지고기를 넣고 볶습니다.", img: "" },
            { text: "두반장과 고춧가루를 넣고 볶습니다.", img: "" },
            { text: "물을 넣고 끓입니다.", img: "" },
            { text: "두부를 넣고 부서지지 않게 섞습니다.", img: "" },
            { text: "전분물로 농도를 맞춥니다.", img: "" },
            { text: "참기름을 둘러 완성합니다.", img: "" }
        ]
    },
    {
        id: 19,
        target: "아이 가정",
        category: "중식",
        title: "꿔바로우 (찹쌀탕수육)",
        img: "images/꿔바로우.jpg",
        difficulty: 3,
        popularity: 94,
        time: "45분",
        desc: "겉은 바삭하고 속은 쫀득한 찹쌀탕수육",
        reason: "새콤달콤한 맛으로 아이들이 좋아합니다.",
        ingredients: ["돼지고기", "감자전분", "식초", "설탕", "간장", "당근", "양파", "식용유"],
        steps: [
            { text: "돼지고기를 먹기 좋게 썰어 준비합니다.", img: "" },
            { text: "감자전분 반죽을 만들어 고기에 입힙니다.", img: "" },
            { text: "170도 기름에서 1차 튀김을 합니다.", img: "" },
            { text: "잠시 식힌 후 2차 튀김으로 바삭함을 살립니다.", img: "" },
            { text: "식초와 설탕으로 소스를 만듭니다.", img: "" },
            { text: "채소를 넣고 소스를 끓입니다.", img: "" },
            { text: "튀긴 고기에 소스를 버무려 완성합니다.", img: "" }
        ]
    },
    {
        id: 20,
        target: "1인 가구",
        category: "중식",
        title: "토마토 달걀 볶음",
        img: "images/토마토달걀볶음.jpg",
        difficulty: 1,
        popularity: 89,
        time: "8분",
        desc: "중국 가정식의 대표 메뉴",
        reason: "재료가 간단하고 영양이 풍부합니다.",
        ingredients: ["토마토", "달걀", "소금", "대파", "설탕", "식용유"],
        steps: [
            { text: "토마토를 큼직하게 썰어 준비합니다.", img: "" },
            { text: "달걀을 풀어 스크램블로 먼저 익힙니다.", img: "" },
            { text: "달걀은 따로 덜어둡니다.", img: "" },
            { text: "팬에 토마토를 볶아 수분을 냅니다.", img: "" },
            { text: "소금과 설탕으로 간을 맞춥니다.", img: "" },
            { text: "달걀을 다시 넣고 섞습니다.", img: "" },
            { text: "대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 21,
        target: "전체",
        category: "중식",
        title: "고추잡채와 꽃빵",
        img: "images/고추잡채와꽃빵.jpg",
        difficulty: 2,
        popularity: 87,
        time: "30분",
        desc: "아삭한 채소와 고기를 꽃빵에 싸 먹는 중식",
        reason: "손님 초대용 메뉴로 인기가 많습니다.",
        ingredients: ["피망", "돼지고기", "꽃빵", "굴소스", "양파", "대파", "다진마늘"],
        steps: [
            { text: "피망과 양파를 가늘게 채 썹니다.", img: "" },
            { text: "돼지고기를 채 썰어 준비합니다.", img: "" },
            { text: "팬에 마늘과 대파를 볶아 향을 냅니다.", img: "" },
            { text: "돼지고기를 넣고 볶습니다.", img: "" },
            { text: "피망과 양파를 넣고 강불에서 볶습니다.", img: "" },
            { text: "굴소스로 간을 맞춥니다.", img: "" },
            { text: "꽃빵은 찜기에 쪄 준비합니다.", img: "" },
            { text: "고추잡채를 꽃빵에 넣어 먹습니다.", img: "" }
        ]
    },

    // --- 양식 (Western) ---
    {
        id: 22,
        target: "1인 가구",
        category: "양식",
        title: "베이컨 알리오 올리오",
        img: "images/베이컨알리오올리오.jpg",
        difficulty: 1,
        popularity: 93,
        time: "20분",
        desc: "마늘 향과 베이컨 풍미가 살아있는 오일 파스타",
        reason: "적은 재료로 레스토랑 같은 분위기를 낼 수 있습니다.",
        ingredients: ["파스타면", "마늘", "올리브유", "베이컨", "페페론치노", "소금", "후추", "파슬리"],
        steps: [
            { text: "끓는 물에 소금을 넣고 파스타면을 삶습니다.", img: "" },
            { text: "마늘은 얇게 편 썰고 베이컨은 먹기 좋게 자릅니다.", img: "" },
            { text: "팬에 올리브유를 두르고 마늘을 약불에서 볶습니다.", img: "" },
            { text: "베이컨과 페페론치노를 넣어 풍미를 냅니다.", img: "" },
            { text: "삶은 면을 넣고 볶습니다.", img: "" },
            { text: "면수를 조금 넣어 소스를 유화시킵니다.", img: "" },
            { text: "소금과 후추로 간을 맞춥니다.", img: "" },
            { text: "파슬리를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 23,
        target: "아이 가정",
        category: "양식",
        title: "까르보나라 파스타",
        img: "images/까르보나라파스타.jpg",
        difficulty: 2,
        popularity: 96,
        time: "25분",
        desc: "부드럽고 고소한 크림 파스타",
        reason: "아이들이 가장 좋아하는 양식 메뉴 중 하나입니다.",
        ingredients: ["파스타면", "생크림", "우유", "베이컨", "양파", "파마산치즈", "후추", "버터"],
        steps: [
            { text: "파스타면을 삶아 준비합니다.", img: "" },
            { text: "베이컨과 양파를 볶아 향을 냅니다.", img: "" },
            { text: "버터를 넣고 녹입니다.", img: "" },
            { text: "우유와 생크림을 넣고 끓입니다.", img: "" },
            { text: "파마산치즈를 넣어 농도를 맞춥니다.", img: "" },
            { text: "삶은 면을 넣고 소스를 입힙니다.", img: "" },
            { text: "후추를 듬뿍 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 24,
        target: "전체",
        category: "양식",
        title: "찹스테이크",
        img: "images/찹스테이크.jpg",
        difficulty: 2,
        popularity: 92,
        time: "25분",
        desc: "부드러운 소고기와 채소를 함께 즐기는 스테이크 요리",
        reason: "손님상이나 특별한 날 식사로 좋습니다.",
        ingredients: ["소고기", "파프리카", "양파", "돈까스소스", "케첩", "버터", "후추", "마늘"],
        steps: [
            { text: "소고기를 큼직하게 썰고 밑간을 합니다.", img: "" },
            { text: "파프리카와 양파를 먹기 좋게 자릅니다.", img: "" },
            { text: "팬에 버터를 녹이고 마늘을 볶습니다.", img: "" },
            { text: "소고기를 강불에서 빠르게 구워냅니다.", img: "" },
            { text: "채소를 넣고 함께 볶습니다.", img: "" },
            { text: "케첩과 돈까스소스를 넣어 버무립니다.", img: "" },
            { text: "후추를 뿌려 마무리합니다.", img: "" }
        ]
    },
    {
        id: 25,
        target: "부모님",
        category: "양식",
        title: "토마토 카프레제 샐러드",
        img: "images/토마토카프레제샐러드.jpg",
        difficulty: 1,
        popularity: 84,
        time: "5분",
        desc: "신선한 토마토와 치즈가 어우러진 건강 샐러드",
        reason: "입맛을 돋우는 가벼운 전채요리입니다.",
        ingredients: ["토마토", "모짜렐라치즈", "발사믹식초", "올리브유", "바질", "후추"],
        steps: [
            { text: "토마토와 치즈를 비슷한 두께로 썹니다.", img: "" },
            { text: "접시에 번갈아 담아줍니다.", img: "" },
            { text: "올리브유를 골고루 뿌립니다.", img: "" },
            { text: "발사믹식초를 둘러줍니다.", img: "" },
            { text: "바질과 후추를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 26,
        target: "1인 가구",
        category: "양식",
        title: "콘치즈",
        img: "images/콘치즈.webp",
        difficulty: 1,
        popularity: 95,
        time: "8분",
        desc: "달콤하고 고소한 국민 간식",
        reason: "간단하지만 만족도가 매우 높은 메뉴입니다.",
        ingredients: ["옥수수캔", "모짜렐라치즈", "마요네즈", "설탕", "버터", "파슬리"],
        steps: [
            { text: "옥수수의 물기를 제거합니다.", img: "" },
            { text: "옥수수와 마요네즈를 섞습니다.", img: "" },
            { text: "설탕과 버터를 넣어 풍미를 더합니다.", img: "" },
            { text: "오븐용 그릇에 담습니다.", img: "" },
            { text: "치즈를 듬뿍 올립니다.", img: "" },
            { text: "오븐이나 에어프라이어에 구워줍니다.", img: "" },
            { text: "파슬리를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 27,
        target: "아이 가정",
        category: "양식",
        title: "식빵 치즈 피자",
        img: "images/식빵치즈피자.jpg",
        difficulty: 1,
        popularity: 90,
        time: "15분",
        desc: "아이들과 만들기 좋은 초간단 피자",
        reason: "집에서도 부담 없이 피자를 즐길 수 있습니다.",
        ingredients: ["식빵", "피자소스", "모짜렐라치즈", "햄", "옥수수", "파프리카"],
        steps: [
            { text: "식빵을 오븐 팬에 올립니다.", img: "" },
            { text: "피자소스를 고르게 펴 바릅니다.", img: "" },
            { text: "햄과 채소를 올립니다.", img: "" },
            { text: "치즈를 듬뿍 뿌립니다.", img: "" },
            { text: "에어프라이어 또는 오븐에 넣습니다.", img: "" },
            { text: "치즈가 녹고 노릇해질 때까지 굽습니다.", img: "" }
        ]
    },
    {
        id: 28,
        target: "전체",
        category: "양식",
        title: "에그인헬 (Shakshuka)",
        img: "images/에그인헬.webp",
        difficulty: 2,
        popularity: 91,
        time: "25분",
        desc: "토마토 소스에 달걀을 익혀 먹는 브런치 메뉴",
        reason: "카페 스타일 브런치를 집에서 즐길 수 있습니다.",
        ingredients: ["토마토소스", "달걀", "소시지", "양파", "모짜렐라치즈", "파프리카", "올리브유"],
        steps: [
            { text: "양파와 파프리카를 썰어 준비합니다.", img: "" },
            { text: "팬에 올리브유를 두르고 채소를 볶습니다.", img: "" },
            { text: "소시지를 넣고 함께 볶습니다.", img: "" },
            { text: "토마토소스를 넣고 끓입니다.", img: "" },
            { text: "달걀을 깨뜨려 넣습니다.", img: "" },
            { text: "치즈를 올리고 뚜껑을 덮습니다.", img: "" },
            { text: "달걀이 익을 때까지 기다립니다.", img: "" },
            { text: "빵과 함께 곁들여 먹습니다.", img: "" }
        ]
    },

    // --- 야외/캠핑 (Camping) ---
    {
        id: 29,
        target: "전체",
        category: "야외/캠핑",
        title: "모둠 꼬치구이",
        img: "images/모듬꼬치구이.webp",
        difficulty: 2,
        popularity: 94,
        time: "30분",
        desc: "숯불 향 가득한 캠핑 대표 꼬치 요리",
        reason: "캠핑 분위기를 가장 잘 살려주는 메뉴입니다.",
        ingredients: ["닭고기", "대파", "파프리카", "허브솔트", "양파", "식용유"],
        steps: [
            { text: "닭고기를 한입 크기로 자릅니다.", img: "" },
            { text: "대파, 양파, 파프리카를 비슷한 크기로 썹니다.", img: "" },
            { text: "꼬치에 재료를 번갈아 끼웁니다.", img: "" },
            { text: "허브솔트를 골고루 뿌립니다.", img: "" },
            { text: "그릴 또는 숯불에 올립니다.", img: "" },
            { text: "앞뒤로 뒤집으며 노릇하게 굽습니다.", img: "" },
            { text: "취향에 따라 바비큐 소스를 곁들입니다.", img: "" }
        ]
    },
    {
        id: 30,
        target: "1인 가구",
        category: "야외/캠핑",
        title: "순두부 열라면",
        img: "images/순두부열라면.jpg",
        difficulty: 1,
        popularity: 98,
        time: "7분",
        desc: "얼큰함과 부드러움이 공존하는 캠핑 라면",
        reason: "캠핑장에서 가장 실패 없는 메뉴입니다.",
        ingredients: ["라면", "순두부", "대파", "달걀", "고춧가루", "물"],
        steps: [
            { text: "냄비에 물을 넣고 끓입니다.", img: "" },
            { text: "면과 스프를 넣습니다.", img: "" },
            { text: "순두부를 크게 떠 넣습니다.", img: "" },
            { text: "대파를 썰어 넣습니다.", img: "" },
            { text: "달걀을 넣고 익힙니다.", img: "" },
            { text: "고춧가루를 약간 추가합니다.", img: "" },
            { text: "보글보글 끓여 완성합니다.", img: "" }
        ]
    },
    {
        id: 31,
        target: "전체",
        category: "야외/캠핑",
        title: "바지락 술찜",
        img: "images/바지락술찜.webp",
        difficulty: 1,
        popularity: 93,
        time: "15분",
        desc: "버터와 마늘 향이 가득한 감성 캠핑 요리",
        reason: "간단한 재료로 고급 술안주를 만들 수 있습니다.",
        ingredients: ["바지락", "마늘", "버터", "청주", "후추", "대파"],
        steps: [
            { text: "바지락을 소금물에 해감합니다.", img: "" },
            { text: "마늘을 편 썰어 준비합니다.", img: "" },
            { text: "냄비에 버터를 녹입니다.", img: "" },
            { text: "마늘을 넣고 향을 냅니다.", img: "" },
            { text: "바지락을 넣고 볶습니다.", img: "" },
            { text: "청주를 붓고 뚜껑을 덮습니다.", img: "" },
            { text: "조개가 입을 벌리면 후추와 대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 32,
        target: "아이 가정",
        category: "야외/캠핑",
        title: "소시지 야채볶음 (쏘야)",
        img: "images/소시지야채볶음.jpg",
        difficulty: 1,
        popularity: 92,
        time: "15분",
        desc: "달콤짭짤한 국민 반찬",
        reason: "아이들과 어른 모두 좋아하는 캠핑 메뉴입니다.",
        ingredients: ["비엔나소시지", "양파", "파프리카", "케첩", "올리고당", "식용유"],
        steps: [
            { text: "소시지에 칼집을 넣습니다.", img: "" },
            { text: "양파와 파프리카를 썰어 준비합니다.", img: "" },
            { text: "팬에 기름을 두르고 소시지를 볶습니다.", img: "" },
            { text: "채소를 넣고 함께 볶습니다.", img: "" },
            { text: "케첩과 올리고당을 넣습니다.", img: "" },
            { text: "양념이 골고루 배도록 볶습니다.", img: "" },
            { text: "접시에 담아 완성합니다.", img: "" }
        ]
    },
    {
        id: 33,
        target: "부모님",
        category: "야외/캠핑",
        title: "비어캔 치킨",
        img: "images/비어캔치킨.jpg",
        difficulty: 3,
        popularity: 89,
        time: "70분",
        desc: "겉은 바삭하고 속은 촉촉한 바비큐 치킨",
        reason: "캠핑장에서 존재감이 가장 큰 메인 요리입니다.",
        ingredients: ["생닭", "캔맥주", "바비큐시즈닝", "올리브유", "후추"],
        steps: [
            { text: "생닭의 물기를 제거합니다.", img: "" },
            { text: "올리브유를 바르고 시즈닝을 뿌립니다.", img: "" },
            { text: "맥주캔 절반을 비웁니다.", img: "" },
            { text: "닭을 맥주캔 위에 세웁니다.", img: "" },
            { text: "그릴에 올리고 뚜껑을 덮습니다.", img: "" },
            { text: "약 1시간 동안 천천히 익힙니다.", img: "" },
            { text: "속까지 완전히 익으면 완성합니다.", img: "" }
        ]
    },
    {
        id: 34,
        target: "전체",
        category: "야외/캠핑",
        title: "콘치즈 불닭볶음면",
        img: "images/콘치즈불닭볶음면.jpg",
        difficulty: 1,
        popularity: 96,
        time: "12분",
        desc: "매운맛과 고소함이 공존하는 캠핑 야식",
        reason: "SNS에서 꾸준히 인기 있는 조합입니다.",
        ingredients: ["불닭볶음면", "옥수수캔", "모짜렐라치즈", "마요네즈", "설탕"],
        steps: [
            { text: "불닭볶음면을 삶습니다.", img: "" },
            { text: "소스를 넣고 비벼줍니다.", img: "" },
            { text: "옥수수와 마요네즈를 섞습니다.", img: "" },
            { text: "면 위에 콘치즈를 올립니다.", img: "" },
            { text: "치즈를 듬뿍 뿌립니다.", img: "" },
            { text: "뚜껑을 덮어 치즈를 녹입니다.", img: "" },
            { text: "잘 섞어 먹습니다.", img: "" }
        ]
    },
    {
        id: 35,
        target: "1인 가구",
        category: "야외/캠핑",
        title: "캠핑장 스팸 부대찌개",
        img: "images/캠핑장스팸부대찌개.jpg",
        difficulty: 1,
        popularity: 94,
        time: "20분",
        desc: "햄과 김치가 듬뿍 들어간 진한 부대찌개",
        reason: "캠핑 저녁 메뉴로 최고의 만족도를 자랑합니다.",
        ingredients: ["스팸", "김치", "라면사리", "사골육수팩", "대파", "두부", "고춧가루"],
        steps: [
            { text: "스팸과 두부를 먹기 좋게 썹니다.", img: "" },
            { text: "냄비에 김치와 햄을 깔아줍니다.", img: "" },
            { text: "사골육수를 붓습니다.", img: "" },
            { text: "끓기 시작하면 두부를 넣습니다.", img: "" },
            { text: "고춧가루를 추가합니다.", img: "" },
            { text: "라면사리를 넣습니다.", img: "" },
            { text: "대파를 올리고 완성합니다.", img: "" }
        ]
    },
    {
        id: 36,
        target: "전체",
        category: "야외/캠핑",
        title: "감바스 알 아히요",
        img: "images/감바스알아히요.jpg",
        difficulty: 1,
        popularity: 95,
        time: "15분",
        desc: "새우와 마늘을 올리브유에 끓여 먹는 스페인 요리",
        reason: "캠핑장에서 분위기를 살려주는 대표 메뉴입니다.",
        ingredients: ["새우", "마늘", "올리브유", "페페론치노", "소금", "후추", "바게트"],
        steps: [
            { text: "새우의 내장을 제거합니다.", img: "" },
            { text: "마늘을 편 썰어 준비합니다.", img: "" },
            { text: "팬에 올리브유를 넉넉히 붓습니다.", img: "" },
            { text: "마늘과 페페론치노를 넣어 향을 냅니다.", img: "" },
            { text: "새우를 넣고 익힙니다.", img: "" },
            { text: "소금과 후추로 간을 합니다.", img: "" },
            { text: "바게트와 함께 곁들여 먹습니다.", img: "" }
        ]
    },
    {
        id: 37,
        target: "1인 가구",
        category: "한식",
        title: "계란말이",
        img: "images/계란말이.jpg",
        difficulty: 1,
        popularity: 90,
        time: "15분",
        desc: "부드럽고 고소한 기본 반찬",
        reason: "냉장고에 계란만 있어도 만들 수 있는 간단한 메뉴입니다.",
        ingredients: ["달걀", "대파", "소금", "식용유", "설탕"],
        steps: [
            { text: "달걀을 풀고 소금과 설탕을 넣어 간을 합니다.", img: "" },
            { text: "대파를 송송 썰어 넣습니다.", img: "" },
            { text: "팬에 기름을 두르고 약불에서 말아가며 익힙니다.", img: "" },
            { text: "완전히 익으면 김밥처럼 말아서 썰어줍니다.", img: "" }
        ]
    },
    {
        id: 38,
        target: "전체",
        category: "한식",
        title: "감자조림",
        img: "images/감자조림.jpg",
        difficulty: 1,
        popularity: 88,
        time: "25분",
        desc: "달콤짭짤한 밑반찬의 정석",
        reason: "냉장고에 오래 보관 가능해서 만들어두면 유용합니다.",
        ingredients: ["감자", "간장", "설탕", "물엿", "참기름", "깨", "식용유"],
        steps: [
            { text: "감자를 한입 크기로 썰어 준비합니다.", img: "" },
            { text: "팬에 기름을 두르고 감자를 노릇하게 볶습니다.", img: "" },
            { text: "간장, 설탕, 물을 넣고 졸입니다.", img: "" },
            { text: "물엿과 참기름을 넣고 윤기 나게 마무리합니다.", img: "" }
        ]
    },
    {
        id: 39,
        target: "부모님",
        category: "한식",
        title: "시금치나물",
        img: "images/시금치나물.jpg",
        difficulty: 1,
        popularity: 85,
        time: "8분",
        desc: "담백하고 영양 가득한 나물 반찬",
        reason: "부모님이 선호하는 건강한 밑반찬입니다.",
        ingredients: ["시금치", "다진마늘", "간장", "참기름", "깨", "소금"],
        steps: [
            { text: "시금치를 끓는 물에 살짝 데칩니다.", img: "" },
            { text: "찬물에 헹궈 물기를 꼭 짭니다.", img: "" },
            { text: "양념 재료를 넣고 조물조물 무칩니다.", img: "" }
        ]
    },
    {
        id: 40,
        target: "아이 가정",
        category: "한식",
        title: "떡볶이",
        img: "images/떡볶이.jpg",
        difficulty: 2,
        popularity: 96,
        time: "25분",
        desc: "매콤달콤한 국민 간식",
        reason: "아이들이 특히 좋아하는 메뉴입니다.",
        ingredients: ["떡", "어묵", "고추장", "고춧가루", "설탕", "간장", "대파", "물"],
        steps: [
            { text: "떡은 미지근한 물에 불려둡니다.", img: "" },
            { text: "팬에 물과 양념을 넣고 끓입니다.", img: "" },
            { text: "떡과 어묵을 넣고 졸입니다.", img: "" },
            { text: "대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 41,
        target: "1인 가구",
        category: "한식",
        title: "김치전",
        img: "images/김치전.jpg",
        difficulty: 1,
        popularity: 93,
        time: "20분",
        desc: "바삭하고 맛있는 비 오는 날 별미",
        reason: "김치만 있으면 바로 만들 수 있습니다.",
        ingredients: ["김치", "부침가루", "물", "식용유", "달걀"],
        steps: [
            { text: "김치를 잘게 썰어 준비합니다.", img: "" },
            { text: "부침가루와 물을 섞어 반죽을 만듭니다.", img: "" },
            { text: "팬에 기름을 두르고 앞뒤로 노릇하게 굽습니다.", img: "" }
        ]
    },
    {
        id: 42,
        target: "전체",
        category: "한식",
        title: "순두부찌개",
        img: "images/순두부찌개.jpg",
        difficulty: 2,
        popularity: 94,
        time: "25분",
        desc: "부드러운 순두부가 일품인 찌개",
        reason: "매콤하면서도 속이 편안한 메뉴입니다.",
        ingredients: ["순두부", "돼지고기", "김치", "달걀", "대파", "고춧가루", "다진마늘", "멸치육수"],
        steps: [
            { text: "돼지고기와 김치를 볶습니다.", img: "" },
            { text: "육수를 붓고 끓입니다.", img: "" },
            { text: "순두부를 넣고 한소끔 끓입니다.", img: "" },
            { text: "달걀을 풀어 넣고 대파를 올려 마무리합니다.", img: "" }
        ]
    },
    {
        id: 43,
        target: "부모님",
        category: "한식",
        title: "갈비찜",
        img: "images/갈비찜.jpg",
        difficulty: 3,
        popularity: 97,
        time: "90분",
        desc: "부드럽고 깊은 맛의 명절 요리",
        reason: "특별한 날 부모님께 대접하기 좋은 요리입니다.",
        ingredients: ["소갈비", "무", "당근", "밤", "간장", "설탕", "다진마늘", "생강", "배"],
        steps: [
            { text: "갈비를 찬물에 담가 핏물을 뺍니다.", img: "" },
            { text: "양념장을 만들어 갈비를 재웁니다.", img: "" },
            { text: "냄비에 갈비와 채소를 넣고 푹 삶습니다.", img: "" },
            { text: "국물이 자작해질 때까지 졸여 완성합니다.", img: "" }
        ]
    },
    {
        id: 44,
        target: "1인 가구",
        category: "한식",
        title: "참치마요덮밥",
        img: "images/참치마요덮밥.jpg",
        difficulty: 1,
        popularity: 91,
        time: "5분",
        desc: "고소하고 간편한 자취 메뉴",
        reason: "5분만 투자하면 든든한 한 끼가 됩니다.",
        ingredients: ["참치캔", "마요네즈", "밥", "김", "참기름", "대파"],
        steps: [
            { text: "참치 기름을 빼고 마요네즈와 섞습니다.", img: "" },
            { text: "따뜻한 밥 위에 올립니다.", img: "" },
            { text: "김과 대파를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 45,
        target: "아이 가정",
        category: "한식",
        title: "닭강정",
        img: "images/닭강정.jpg",
        difficulty: 2,
        popularity: 95,
        time: "40분",
        desc: "달콤바삭한 아이들이 좋아하는 치킨",
        reason: "매운맛 없이 달콤해서 아이들이 좋아합니다.",
        ingredients: ["닭고기", "전분", "케첩", "물엿", "간장", "설탕", "식용유"],
        steps: [
            { text: "닭고기를 한입 크기로 썰어 전분을 묻힙니다.", img: "" },
            { text: "기름에 바삭하게 튀깁니다.", img: "" },
            { text: "양념을 팬에서 끓인 뒤 닭을 넣고 버무립니다.", img: "" }
        ]
    },
    {
        id: 46,
        target: "전체",
        category: "한식",
        title: "비빔밥",
        img: "images/비빔밥.jpg",
        difficulty: 2,
        popularity: 98,
        time: "30분",
        desc: "다양한 나물과 고추장의 조화",
        reason: "영양 균형이 좋은 한국 대표 음식입니다.",
        ingredients: ["밥", "시금치", "콩나물", "당근", "호박", "고추장", "참기름", "달걀"],
        steps: [
            { text: "각종 나물을 삶거나 볶아 준비합니다.", img: "" },
            { text: "밥 위에 나물을 보기 좋게 올립니다.", img: "" },
            { text: "계란후라이와 고추장, 참기름을 넣고 비벼 먹습니다.", img: "" }
        ]
    },
    {
        id: 47,
        target: "1인 가구",
        category: "일식",
        title: "연어덮밥",
        img: "images/연어덮밥.jpg",
        difficulty: 1,
        popularity: 92,
        time: "15분",
        desc: "신선하고 담백한 일식 덮밥",
        reason: "간단한 재료로 고급스러운 느낌을 낼 수 있습니다.",
        ingredients: ["연어", "밥", "간장", "와사비", "깨", "쪽파"],
        steps: [
            { text: "연어를 적당한 크기로 썰습니다.", img: "" },
            { text: "밥 위에 연어를 올립니다.", img: "" },
            { text: "간장과 와사비를 곁들여 먹습니다.", img: "" }
        ]
    },
    {
        id: 48,
        target: "전체",
        category: "일식",
        title: "우동",
        img: "images/우동.jpg",
        difficulty: 1,
        popularity: 89,
        time: "20분",
        desc: "따뜻하고 시원한 일본식 면 요리",
        reason: "속이 편안하고 만들기 쉽습니다.",
        ingredients: ["우동면", "가쓰오부시", "간장", "맛술", "대파", "유부"],
        steps: [
            { text: "육수를 만들어 간을 맞춥니다.", img: "" },
            { text: "우동면을 삶아 준비합니다.", img: "" },
            { text: "그릇에 면과 육수를 담고 고명을 올립니다.", img: "" }
        ]
    },
    {
        id: 49,
        target: "아이 가정",
        category: "일식",
        title: "오므라이스",
        img: "images/오므라이스.jpg",
        difficulty: 2,
        popularity: 94,
        time: "25분",
        desc: "부드러운 계란으로 감싼 볶음밥",
        reason: "아이들이 가장 좋아하는 일식 메뉴 중 하나입니다.",
        ingredients: ["밥", "달걀", "케첩", "양파", "당근", "햄", "버터"],
        steps: [
            { text: "야채와 햄을 볶아 케첩밥을 만듭니다.", img: "" },
            { text: "계란을 얇게 부쳐 밥을 감쌉니다.", img: "" },
            { text: "위에 케첩을 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 50,
        target: "부모님",
        category: "일식",
        title: "미소시루",
        img: "images/미소시루.jpg",
        difficulty: 1,
        popularity: 87,
        time: "15분",
        desc: "구수한 일본식 된장국",
        reason: "담백하고 소화가 잘 되어 부모님께 좋습니다.",
        ingredients: ["된장", "두부", "미역", "대파", "물"],
        steps: [
            { text: "물을 끓이고 된장을 풀어 넣습니다.", img: "" },
            { text: "두부와 미역을 넣고 끓입니다.", img: "" },
            { text: "대파를 올려 마무리합니다.", img: "" }
        ]
    },
    {
        id: 51,
        target: "1인 가구",
        category: "중식",
        title: "계란볶음밥",
        img: "images/계란볶음밥.jpg",
        difficulty: 1,
        popularity: 90,
        time: "15분",
        desc: "고소하고 간단한 중식 볶음밥",
        reason: "재료가 적어도 맛있게 만들 수 있습니다.",
        ingredients: ["밥", "달걀", "대파", "간장", "식용유", "참기름"],
        steps: [
            { text: "달걀을 스크램블로 익힙니다.", img: "" },
            { text: "밥을 넣고 볶습니다.", img: "" },
            { text: "간장과 대파를 넣어 마무리합니다.", img: "" }
        ]
    },
    {
        id: 52,
        target: "전체",
        category: "중식",
        title: "깐풍기",
        img: "images/깐풍기.jpg",
        difficulty: 3,
        popularity: 93,
        time: "45분",
        desc: "바삭하고 매콤달콤한 중식 요리",
        reason: "손님 초대 시 인기 있는 메뉴입니다.",
        ingredients: ["닭고기", "전분", "고추", "간장", "식초", "설탕", "마늘"],
        steps: [
            { text: "닭고기를 튀김옷을 입혀 바삭하게 튀깁니다.", img: "" },
            { text: "양념 소스를 만듭니다.", img: "" },
            { text: "튀긴 닭에 소스를 버무려 완성합니다.", img: "" }
        ]
    },
    {
        id: 53,
        target: "아이 가정",
        category: "중식",
        title: "새우볶음밥",
        img: "images/새우볶음밥.jpg",
        difficulty: 2,
        popularity: 91,
        time: "20분",
        desc: "탱글한 새우가 들어간 볶음밥",
        reason: "아이들이 좋아하는 해산물 볶음밥입니다.",
        ingredients: ["밥", "새우", "달걀", "당근", "완두콩", "간장", "식용유"],
        steps: [
            { text: "새우를 볶아 익힙니다.", img: "" },
            { text: "야채와 밥을 넣고 볶습니다.", img: "" },
            { text: "간장으로 간을 맞춰 완성합니다.", img: "" }
        ]
    },
    {
        id: 54,
        target: "1인 가구",
        category: "양식",
        title: "크림파스타",
        img: "images/크림파스타.jpg",
        difficulty: 2,
        popularity: 94,
        time: "25분",
        desc: "고소하고 부드러운 크림 파스타",
        reason: "집에서도 레스토랑 느낌을 낼 수 있습니다.",
        ingredients: ["파스타면", "생크림", "베이컨", "양파", "파마산치즈", "버터", "후추"],
        steps: [
            { text: "파스타면을 삶아 준비합니다.", img: "" },
            { text: "베이컨과 양파를 볶습니다.", img: "" },
            { text: "생크림을 넣고 끓인 뒤 면과 섞습니다.", img: "" },
            { text: "치즈와 후추를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 55,
        target: "전체",
        category: "양식",
        title: "토마토 스파게티",
        img: "images/토마토스파게티.jpg",
        difficulty: 1,
        popularity: 92,
        time: "25분",
        desc: "상큼한 토마토 소스 파스타",
        reason: "가장 기본이 되면서도 실패 없는 메뉴입니다.",
        ingredients: ["파스타면", "토마토소스", "양파", "마늘", "올리브유", "바질"],
        steps: [
            { text: "면을 삶아 준비합니다.", img: "" },
            { text: "마늘과 양파를 볶고 토마토소스를 넣습니다.", img: "" },
            { text: "면과 섞어 완성합니다.", img: "" }
        ]
    },
    {
        id: 56,
        target: "아이 가정",
        category: "양식",
        title: "함박스테이크",
        img: "images/함박스테이크.jpg",
        difficulty: 2,
        popularity: 95,
        time: "35분",
        desc: "부드럽고 육즙 가득한 함박",
        reason: "아이들이 특히 좋아하는 양식 메뉴입니다.",
        ingredients: ["다진소고기", "양파", "빵가루", "달걀", "데미글라스소스", "버터"],
        steps: [
            { text: "재료를 섞어 패티를 만듭니다.", img: "" },
            { text: "팬에 구워 익힙니다.", img: "" },
            { text: "소스를 끼얹어 완성합니다.", img: "" }
        ]
    },
    {
        id: 57,
        target: "1인 가구",
        category: "양식",
        title: "스크램블 에그",
        img: "images/스크램블에그.jpg",
        difficulty: 1,
        popularity: 88,
        time: "5분",
        desc: "부드럽고 고소한 아침 메뉴",
        reason: "가장 빠르고 간단한 양식 요리입니다.",
        ingredients: ["달걀", "우유", "버터", "소금", "후추"],
        steps: [
            { text: "달걀과 우유를 섞습니다.", img: "" },
            { text: "버터를 녹인 팬에 넣고 저어가며 익힙니다.", img: "" },
            { text: "소금과 후추로 간을 맞춥니다.", img: "" }
        ]
    },
    {
        id: 58,
        target: "전체",
        category: "야외/캠핑",
        title: "캠핑 삼겹살",
        img: "images/캠핑삼겹살.jpg",
        difficulty: 1,
        popularity: 99,
        time: "30분",
        desc: "야외에서 즐기는 삼겹살 구이",
        reason: "캠핑의 필수 메뉴입니다.",
        ingredients: ["삼겹살", "상추", "마늘", "쌈장", "소금"],
        steps: [
            { text: "그릴에 삼겹살을 굽습니다.", img: "" },
            { text: "마늘도 함께 구워줍니다.", img: "" },
            { text: "상추에 싸서 먹습니다.", img: "" }
        ]
    },
    {
        id: 59,
        target: "전체",
        category: "야외/캠핑",
        title: "부대찌개",
        img: "images/부대찌개.jpg",
        difficulty: 2,
        popularity: 96,
        time: "30분",
        desc: "얼큰하고 푸짐한 캠핑 전골",
        reason: "여러 사람이 함께 나눠 먹기 좋습니다.",
        ingredients: ["스팸", "소시지", "김치", "라면사리", "고추장", "고춧가루", "대파"],
        steps: [
            { text: "냄비에 재료를 보기 좋게 담습니다.", img: "" },
            { text: "물을 붓고 양념을 넣어 끓입니다.", img: "" },
            { text: "라면사리를 넣고 완성합니다.", img: "" }
        ]
    },
    {
        id: 60,
        target: "1인 가구",
        category: "야외/캠핑",
        title: "핫도그",
        img: "images/핫도그.jpg",
        difficulty: 1,
        popularity: 87,
        time: "15분",
        desc: "간편하게 즐기는 캠핑 간식",
        reason: "준비물이 적고 만들기 쉽습니다.",
        ingredients: ["소시지", "핫도그빵", "케첩", "머스타드", "피클"],
        steps: [
            { text: "소시지를 굽거나 데웁니다.", img: "" },
            { text: "빵에 넣고 소스를 뿌립니다.", img: "" }
        ]
    },
    {
        id: 61,
        target: "전체",
        category: "한식",
        title: "오징어볶음",
        img: "images/오징어볶음.jpg",
        difficulty: 2,
        popularity: 92,
        time: "25분",
        desc: "매콤한 오징어 볶음 요리",
        reason: "밥반찬으로 인기가 많습니다.",
        ingredients: ["오징어", "양파", "당근", "고추장", "고춧가루", "설탕", "다진마늘"],
        steps: [
            { text: "오징어를 손질해 한입 크기로 썹니다.", img: "" },
            { text: "양념장을 만들어 오징어에 버무립니다.", img: "" },
            { text: "팬에 볶아 완성합니다.", img: "" }
        ]
    },
    {
        id: 62,
        target: "부모님",
        category: "한식",
        title: "콩나물국",
        img: "images/콩나물국.jpg",
        difficulty: 1,
        popularity: 86,
        time: "20분",
        desc: "시원하고 담백한 해장국",
        reason: "속이 편안하고 만들기 쉽습니다.",
        ingredients: ["콩나물", "대파", "다진마늘", "국간장", "소금", "멸치육수"],
        steps: [
            { text: "육수를 끓입니다.", img: "" },
            { text: "콩나물을 넣고 끓입니다.", img: "" },
            { text: "간을 맞추고 대파를 올려 완성합니다.", img: "" }
        ]
    },
    {
        id: 63,
        target: "아이 가정",
        category: "한식",
        title: "계란국",
        img: "images/계란국.jpg",
        difficulty: 1,
        popularity: 89,
        time: "8분",
        desc: "부드럽고 따뜻한 계란국",
        reason: "아이들이 거부감 없이 먹을 수 있습니다.",
        ingredients: ["달걀", "대파", "국간장", "멸치육수", "소금"],
        steps: [
            { text: "육수를 끓입니다.", img: "" },
            { text: "푼 계란을 천천히 넣습니다.", img: "" },
            { text: "대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 64,
        target: "1인 가구",
        category: "한식",
        title: "라면",
        img: "images/라면.jpg",
        difficulty: 1,
        popularity: 99,
        time: "5분",
        desc: "언제 먹어도 맛있는 기본 라면",
        reason: "가장 빠르고 확실한 한 끼입니다.",
        ingredients: ["라면", "물", "계란", "대파"],
        steps: [
            { text: "물을 끓이고 면과 스프를 넣습니다.", img: "" },
            { text: "계란과 대파를 추가합니다.", img: "" },
            { text: "면이 익으면 완성입니다.", img: "" }
        ]
    },
    {
        id: 65,
        target: "전체",
        category: "한식",
        title: "잡채",
        img: "images/잡채.jpg",
        difficulty: 2,
        popularity: 94,
        time: "40분",
        desc: "당면과 야채의 조화",
        reason: "명절이나 손님 초대 시 자주 만드는 메뉴입니다.",
        ingredients: ["당면", "시금치", "당근", "양파", "돼지고기", "간장", "설탕", "참기름"],
        steps: [
            { text: "당면을 삶아 준비합니다.", img: "" },
            { text: "야채와 고기를 각각 볶습니다.", img: "" },
            { text: "모든 재료를 섞고 양념합니다.", img: "" }
        ]
    },
    {
        id: 66,
        target: "부모님",
        category: "한식",
        title: "북어국",
        img: "images/북어국.jpg",
        difficulty: 1,
        popularity: 84,
        time: "25분",
        desc: "시원하고 담백한 해장국",
        reason: "속 풀이에 좋은 메뉴입니다.",
        ingredients: ["북어", "콩나물", "두부", "대파", "다진마늘", "국간장"],
        steps: [
            { text: "북어를 물에 불립니다.", img: "" },
            { text: "냄비에 재료를 넣고 끓입니다.", img: "" },
            { text: "간을 맞춰 완성합니다.", img: "" }
        ]
    },
    {
        id: 67,
        target: "1인 가구",
        category: "일식",
        title: "규카츠",
        img: "images/규카츠.jpg",
        difficulty: 2,
        popularity: 90,
        time: "30분",
        desc: "겉은 바삭하고 속은 촉촉한 소고기 카츠",
        reason: "특별한 날에 해먹기 좋은 일식입니다.",
        ingredients: ["소고기", "빵가루", "달걀", "밀가루", "소금", "후추", "식용유"],
        steps: [
            { text: "소고기에 밀가루-계란-빵가루 순으로 옷을 입힙니다.", img: "" },
            { text: "기름에 튀겨 완성합니다.", img: "" }
        ]
    },
    {
        id: 68,
        target: "전체",
        category: "일식",
        title: "차슈라멘",
        img: "images/차슈라멘.jpg",
        difficulty: 3,
        popularity: 95,
        time: "60분",
        desc: "진한 육수와 부드러운 차슈",
        reason: "집에서도 라멘집 맛을 낼 수 있습니다.",
        ingredients: ["라멘면", "돼지고기", "간장", "맛술", "마늘", "생강", "계란"],
        steps: [
            { text: "돼지고기를 양념에 조려 차슈를 만듭니다.", img: "" },
            { text: "육수를 준비하고 면을 삶습니다.", img: "" },
            { text: "그릇에 면과 육수, 고명을 담아 완성합니다.", img: "" }
        ]
    },
    {
        id: 69,
        target: "아이 가정",
        category: "양식",
        title: "피자 토스트",
        img: "images/피자토스트.jpg",
        difficulty: 1,
        popularity: 91,
        time: "15분",
        desc: "간단하고 맛있는 키즈 메뉴",
        reason: "아이들이 좋아하는 피자 맛을 토스트로 즐깁니다.",
        ingredients: ["식빵", "피자소스", "모짜렐라치즈", "햄", "옥수수"],
        steps: [
            { text: "식빵에 피자소스를 바릅니다.", img: "" },
            { text: "토핑과 치즈를 올립니다.", img: "" },
            { text: "오븐이나 에어프라이어에 구워 완성합니다.", img: "" }
        ]
    },
    {
        id: 70,
        target: "1인 가구",
        category: "양식",
        title: "치킨샐러드",
        img: "images/치킨샐러드.jpg",
        difficulty: 1,
        popularity: 88,
        time: "20분",
        desc: "담백하고 건강한 한 끼",
        reason: "다이어트 중에도 든든하게 먹을 수 있습니다.",
        ingredients: ["닭가슴살", "양상추", "토마토", "오이", "올리브유", "소금", "후추"],
        steps: [
            { text: "닭가슴살을 삶거나 구워 준비합니다.", img: "" },
            { text: "야채를 씻어 썰어줍니다.", img: "" },
            { text: "모두 섞고 드레싱을 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 71,
        target: "전체",
        category: "중식",
        title: "고추잡채",
        img: "images/고추잡채.jpg",
        difficulty: 2,
        popularity: 89,
        time: "30분",
        desc: "아삭한 채소와 고기의 조화",
        reason: "꽃빵과 함께 먹으면 더 맛있습니다.",
        ingredients: ["돼지고기", "피망", "양파", "굴소스", "마늘", "대파"],
        steps: [
            { text: "재료를 채 썹니다.", img: "" },
            { text: "고기를 먼저 볶습니다.", img: "" },
            { text: "채소를 넣고 굴소스로 간해 완성합니다.", img: "" }
        ]
    },
    {
        id: 72,
        target: "부모님",
        category: "한식",
        title: "호박전",
        img: "images/호박전.jpg",
        difficulty: 1,
        popularity: 85,
        time: "20분",
        desc: "부드럽고 고소한 전 요리",
        reason: "부모님 입맛에 잘 맞는 담백한 전입니다.",
        ingredients: ["애호박", "부침가루", "달걀", "소금", "식용유"],
        steps: [
            { text: "호박을 둥글게 썹니다.", img: "" },
            { text: "부침가루와 계란을 묻힙니다.", img: "" },
            { text: "팬에 노릇하게 구워 완성합니다.", img: "" }
        ]
    },
    {
        id: 73,
        target: "1인 가구",
        category: "한식",
        title: "김치볶음",
        img: "images/김치볶음.jpg",
        difficulty: 1,
        popularity: 90,
        time: "15분",
        desc: "밥반찬으로 최고인 볶음김치",
        reason: "신김치가 있을 때 바로 만들 수 있습니다.",
        ingredients: ["김치", "설탕", "참기름", "깨", "대파"],
        steps: [
            { text: "김치를 적당한 크기로 썹니다.", img: "" },
            { text: "팬에 볶으며 설탕을 넣습니다.", img: "" },
            { text: "참기름과 깨를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 74,
        target: "전체",
        category: "한식",
        title: "닭볶음탕",
        img: "images/닭볶음탕.jpg",
        difficulty: 2,
        popularity: 93,
        time: "45분",
        desc: "매콤하고 국물 맛있는 닭요리",
        reason: "가족 모두가 좋아하는 메뉴입니다.",
        ingredients: ["닭고기", "감자", "당근", "양파", "고추장", "고춧가루", "간장", "다진마늘"],
        steps: [
            { text: "닭고기를 씻어 준비합니다.", img: "" },
            { text: "양념과 함께 볶습니다.", img: "" },
            { text: "감자와 당근을 넣고 졸입니다.", img: "" },
            { text: "국물이 자작해지면 완성합니다.", img: "" }
        ]
    },
    {
        id: 75,
        target: "아이 가정",
        category: "양식",
        title: "치즈버거",
        img: "images/치즈버거.jpg",
        difficulty: 2,
        popularity: 94,
        time: "30분",
        desc: "집에서 만드는 수제 버거",
        reason: "아이들이 좋아하고 든든합니다.",
        ingredients: ["다진소고기", "버거번", "치즈", "양상추", "토마토", "양파", "케첩", "마요네즈"],
        steps: [
            { text: "패티를 만들어 구웁니다.", img: "" },
            { text: "빵을 굽고 야채를 준비합니다.", img: "" },
            { text: "순서대로 쌓아 완성합니다.", img: "" }
        ]
    },
    {
        id: 76,
        target: "1인 가구",
        category: "양식",
        title: "프렌치토스트",
        img: "images/프렌치토스트.jpg",
        difficulty: 1,
        popularity: 89,
        time: "15분",
        desc: "달콤하고 부드러운 아침 메뉴",
        reason: "식빵만 있으면 바로 만들 수 있습니다.",
        ingredients: ["식빵", "달걀", "우유", "설탕", "버터", "시럽"],
        steps: [
            { text: "달걀, 우유, 설탕을 섞습니다.", img: "" },
            { text: "식빵을 담가 적십니다.", img: "" },
            { text: "버터를 두른 팬에 구워 완성합니다.", img: "" }
        ]
    },
    {
        id: 77,
        target: "전체",
        category: "중식",
        title: "탕수육",
        img: "images/탕수육.jpg",
        difficulty: 3,
        popularity: 96,
        time: "50분",
        desc: "바삭한 튀김과 새콤달콤 소스",
        reason: "중식의 대표 인기 메뉴입니다.",
        ingredients: ["돼지고기", "전분", "식초", "설탕", "케첩", "양파", "당근", "오이"],
        steps: [
            { text: "고기를 튀김옷을 입혀 두 번 튀깁니다.", img: "" },
            { text: "소스를 만들어 끓입니다.", img: "" },
            { text: "튀긴 고기에 소스를 부어 완성합니다.", img: "" }
        ]
    },
    {
        id: 78,
        target: "부모님",
        category: "한식",
        title: "두부전",
        img: "images/두부전.jpg",
        difficulty: 1,
        popularity: 86,
        time: "15분",
        desc: "고소하고 부드러운 두부 부침",
        reason: "담백해서 부모님 식사에 잘 어울립니다.",
        ingredients: ["두부", "부침가루", "달걀", "소금", "식용유"],
        steps: [
            { text: "두부를 썰어 물기를 제거합니다.", img: "" },
            { text: "부침가루와 계란을 묻힙니다.", img: "" },
            { text: "팬에 노릇하게 구워 완성합니다.", img: "" }
        ]
    },
    {
        id: 79,
        target: "1인 가구",
        category: "한식",
        title: "멸치볶음",
        img: "images/멸치볶음.jpg",
        difficulty: 1,
        popularity: 87,
        time: "15분",
        desc: "밥도둑 밑반찬",
        reason: "한 번 만들어두면 오래 먹을 수 있습니다.",
        ingredients: ["잔멸치", "간장", "설탕", "물엿", "참기름", "깨", "식용유"],
        steps: [
            { text: "멸치를 팬에 볶아 비린내를 날립니다.", img: "" },
            { text: "양념을 넣고 조립니다.", img: "" },
            { text: "참기름과 깨를 넣어 마무리합니다.", img: "" }
        ]
    },
    {
        id: 80,
        target: "전체",
        category: "야외/캠핑",
        title: "캠핑 라면",
        img: "images/캠핑라면.jpg",
        difficulty: 1,
        popularity: 95,
        time: "15분",
        desc: "야외에서 끓여 먹는 라면",
        reason: "캠핑의 꽃입니다.",
        ingredients: ["라면", "물", "계란", "김치", "스팸"],
        steps: [
            { text: "버너에 물을 끓입니다.", img: "" },
            { text: "면과 스프, 추가 재료를 넣습니다.", img: "" },
            { text: "익으면 바로 먹습니다.", img: "" }
        ]
    },
    {
        id: 81,
        target: "아이 가정",
        category: "한식",
        title: "김밥",
        img: "images/김밥.jpg",
        difficulty: 2,
        popularity: 97,
        time: "40분",
        desc: "든든하고 휴대하기 좋은 한 끼",
        reason: "소풍이나 도시락으로 최고입니다.",
        ingredients: ["김", "밥", "단무지", "계란", "시금치", "당근", "햄", "참기름"],
        steps: [
            { text: "밥에 참기름과 소금을 섞습니다.", img: "" },
            { text: "속 재료를 준비합니다.", img: "" },
            { text: "김 위에 밥과 재료를 올리고 말아줍니다.", img: "" }
        ]
    },
    {
        id: 82,
        target: "1인 가구",
        category: "양식",
        title: "마늘빵",
        img: "images/마늘빵.jpg",
        difficulty: 1,
        popularity: 88,
        time: "15분",
        desc: "고소한 마늘 버터 향 가득한 빵",
        reason: "파스타와 함께 먹으면 좋습니다.",
        ingredients: ["식빵", "버터", "다진마늘", "파슬리", "소금"],
        steps: [
            { text: "버터와 마늘을 섞습니다.", img: "" },
            { text: "빵에 바르고 구워줍니다.", img: "" }
        ]
    },
    {
        id: 83,
        target: "전체",
        category: "한식",
        title: "보쌈",
        img: "images/보쌈.jpg",
        difficulty: 2,
        popularity: 94,
        time: "60분",
        desc: "부드러운 수육과 김치의 조합",
        reason: "손님 초대나 특별한 날에 좋습니다.",
        ingredients: ["돼지고기", "된장", "마늘", "생강", "월계수잎", "새우젓", "배추김치"],
        steps: [
            { text: "돼지고기를 향신료와 함께 삶습니다.", img: "" },
            { text: "얇게 썰어 접시에 담습니다.", img: "" },
            { text: "김치와 새우젓을 곁들여 먹습니다.", img: "" }
        ]
    },
    {
        id: 84,
        target: "부모님",
        category: "한식",
        title: "미역줄기볶음",
        img: "images/미역줄기볶음.jpg",
        difficulty: 1,
        popularity: 83,
        time: "15분",
        desc: "아삭하고 건강한 밑반찬",
        reason: "칼로리 낮고 영양이 좋습니다.",
        ingredients: ["미역줄기", "당근", "다진마늘", "참기름", "간장", "깨"],
        steps: [
            { text: "미역줄기를 물에 헹굽니다.", img: "" },
            { text: "팬에 볶으며 양념합니다.", img: "" },
            { text: "참기름과 깨를 넣어 완성합니다.", img: "" }
        ]
    },
    {
        id: 85,
        target: "1인 가구",
        category: "중식",
        title: "짜장면",
        img: "images/짜장면.jpg",
        difficulty: 2,
        popularity: 95,
        time: "30분",
        desc: "집에서 만드는 정통 짜장면",
        reason: "배달 대신 직접 만들어 볼 수 있습니다.",
        ingredients: ["중화면", "춘장", "돼지고기", "양파", "호박", "감자", "오이"],
        steps: [
            { text: "야채와 고기를 볶습니다.", img: "" },
            { text: "춘장을 넣어 볶아 소스를 만듭니다.", img: "" },
            { text: "삶은 면에 소스를 올려 완성합니다.", img: "" }
        ]
    },
    {
        id: 86,
        target: "전체",
        category: "양식",
        title: "리조또",
        img: "images/리조또.jpg",
        difficulty: 2,
        popularity: 90,
        time: "35분",
        desc: "크리미한 이탈리아 쌀 요리",
        reason: "고급스러운 분위기를 낼 수 있습니다.",
        ingredients: ["쌀", "양파", "화이트와인", "치킨스톡", "파마산치즈", "버터"],
        steps: [
            { text: "양파를 볶고 쌀을 넣습니다.", img: "" },
            { text: "와인을 넣고 증발시킵니다.", img: "" },
            { text: "스톡을 조금씩 넣어가며 익힙니다.", img: "" },
            { text: "치즈와 버터를 넣어 완성합니다.", img: "" }
        ]
    },
    {
        id: 87,
        target: "아이 가정",
        category: "한식",
        title: "미트볼 조림",
        img: "images/미트볼조림.jpg",
        difficulty: 2,
        popularity: 91,
        time: "30분",
        desc: "달콤한 양념의 미트볼",
        reason: "아이들이 좋아하는 동그란 고기 요리입니다.",
        ingredients: ["다진소고기", "양파", "빵가루", "달걀", "간장", "설탕", "물엿"],
        steps: [
            { text: "재료를 섞어 동그랗게 빚습니다.", img: "" },
            { text: "팬에 구워 익힙니다.", img: "" },
            { text: "양념을 넣고 졸여 완성합니다.", img: "" }
        ]
    },
    {
        id: 88,
        target: "1인 가구",
        category: "일식",
        title: "온소바",
        img: "images/온소바.jpg",
        difficulty: 1,
        popularity: 86,
        time: "20분",
        desc: "따뜻한 메밀국수",
        reason: "속이 편안하고 담백합니다.",
        ingredients: ["메밀면", "가쓰오 육수", "대파", "김", "와사비"],
        steps: [
            { text: "면을 삶아 찬물에 헹굽니다.", img: "" },
            { text: "따뜻한 육수를 준비합니다.", img: "" },
            { text: "그릇에 면과 육수를 담고 고명을 올립니다.", img: "" }
        ]
    },
    {
        id: 89,
        target: "전체",
        category: "한식",
        title: "돼지불백",
        img: "images/돼지불백.jpg",
        difficulty: 2,
        popularity: 93,
        time: "25분",
        desc: "달콤짭짤한 돼지고기 볶음",
        reason: "밥과 함께 먹기 좋은 메뉴입니다.",
        ingredients: ["돼지고기", "양파", "대파", "간장", "설탕", "다진마늘", "참기름"],
        steps: [
            { text: "고기를 양념에 재웁니다.", img: "" },
            { text: "팬에 볶아 익힙니다.", img: "" },
            { text: "양파와 대파를 넣고 마무리합니다.", img: "" }
        ]
    },
    {
        id: 90,
        target: "부모님",
        category: "한식",
        title: "버섯전골",
        img: "images/버섯전골.jpg",
        difficulty: 2,
        popularity: 88,
        time: "35분",
        desc: "다양한 버섯의 풍미",
        reason: "담백하고 건강에 좋은 전골입니다.",
        ingredients: ["표고버섯", "느타리버섯", "팽이버섯", "두부", "숙주", "국간장", "멸치육수"],
        steps: [
            { text: "버섯과 재료를 냄비에 담습니다.", img: "" },
            { text: "육수를 붓고 끓입니다.", img: "" },
            { text: "간을 맞춰 완성합니다.", img: "" }
        ]
    },
    {
        id: 91,
        target: "1인 가구",
        category: "양식",
        title: "아보카도 토스트",
        img: "images/아보카도토스트.jpg",
        difficulty: 1,
        popularity: 87,
        time: "7분",
        desc: "건강하고 간단한 브런치",
        reason: "영양가 높은 아침 메뉴입니다.",
        ingredients: ["식빵", "아보카도", "소금", "후추", "레몬즙", "달걀"],
        steps: [
            { text: "빵을 구워줍니다.", img: "" },
            { text: "아보카도를 으깨 간을 합니다.", img: "" },
            { text: "빵에 바르고 계란을 올려 완성합니다.", img: "" }
        ]
    },
    {
        id: 92,
        target: "전체",
        category: "중식",
        title: "양장피",
        img: "images/양장피.jpg",
        difficulty: 2,
        popularity: 90,
        time: "30분",
        desc: "다양한 재료의 냉채 요리",
        reason: "여름철에 특히 인기 있는 중식입니다.",
        ingredients: ["청경채", "해파리", "계란", "오이", "당근", "겨자소스"],
        steps: [
            { text: "재료를 데치거나 썰어 준비합니다.", img: "" },
            { text: "접시에 보기 좋게 담습니다.", img: "" },
            { text: "겨자소스를 곁들여 먹습니다.", img: "" }
        ]
    },
    {
        id: 93,
        target: "아이 가정",
        category: "한식",
        title: "치즈계란말이",
        img: "images/치즈계란말이.jpg",
        difficulty: 1,
        popularity: 92,
        time: "15분",
        desc: "치즈가 쭉 늘어나는 계란말이",
        reason: "아이들이 특히 좋아하는 버전입니다.",
        ingredients: ["달걀", "슬라이스치즈", "대파", "소금", "식용유"],
        steps: [
            { text: "달걀을 풀고 간을 합니다.", img: "" },
            { text: "팬에 부어가며 치즈를 넣고 말아줍니다.", img: "" },
            { text: "완전히 익으면 썰어 완성합니다.", img: "" }
        ]
    },
    {
        id: 94,
        target: "1인 가구",
        category: "한식",
        title: "고추장찌개",
        img: "images/고추장찌개.jpg",
        difficulty: 1,
        popularity: 89,
        time: "25분",
        desc: "칼칼하고 시원한 찌개",
        reason: "간단한 재료로 깊은 맛을 낼 수 있습니다.",
        ingredients: ["고추장", "애호박", "양파", "두부", "감자", "대파", "멸치육수"],
        steps: [
            { text: "육수에 고추장을 풀어 넣습니다.", img: "" },
            { text: "감자와 야채를 넣고 끓입니다.", img: "" },
            { text: "두부와 대파를 넣어 완성합니다.", img: "" }
        ]
    },
    {
        id: 95,
        target: "전체",
        category: "야외/캠핑",
        title: "캠핑 스테이크",
        img: "images/캠핑스테이크.jpg",
        difficulty: 2,
        popularity: 93,
        time: "25분",
        desc: "야외에서 굽는 두툼한 스테이크",
        reason: "캠핑의 하이라이트 메뉴입니다.",
        ingredients: ["소고기 스테이크", "소금", "후추", "버터", "마늘", "로즈마리"],
        steps: [
            { text: "고기에 소금과 후추로 간합니다.", img: "" },
            { text: "그릴에 구워줍니다.", img: "" },
            { text: "버터와 마늘을 올려 향을 입힙니다.", img: "" }
        ]
    },
    {
        id: 96,
        target: "부모님",
        category: "한식",
        title: "연근조림",
        img: "images/연근조림.jpg",
        difficulty: 1,
        popularity: 84,
        time: "30분",
        desc: "아삭하고 달콤한 밑반찬",
        reason: "부모님 밥상에 자주 오르는 반찬입니다.",
        ingredients: ["연근", "간장", "설탕", "물엿", "식초", "참기름"],
        steps: [
            { text: "연근을 썰어 식초물에 담가둡니다.", img: "" },
            { text: "냄비에 연근과 양념을 넣고 졸입니다.", img: "" },
            { text: "윤기 나게 조려 완성합니다.", img: "" }
        ]
    },
    {
        id: 97,
        target: "1인 가구",
        category: "양식",
        title: "카프레제 샐러드",
        img: "images/카프레제샐러드.jpg",
        difficulty: 1,
        popularity: 86,
        time: "5분",
        desc: "상큼한 토마토와 모짜렐라",
        reason: "간단하면서도 근사한 샐러드입니다.",
        ingredients: ["토마토", "모짜렐라치즈", "바질", "올리브유", "소금", "후추"],
        steps: [
            { text: "토마토와 치즈를 썰어 교차로 담습니다.", img: "" },
            { text: "바질과 올리브유, 소금을 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 98,
        target: "전체",
        category: "한식",
        title: "낙지볶음",
        img: "images/낙지볶음.jpg",
        difficulty: 2,
        popularity: 91,
        time: "25분",
        desc: "매콤한 낙지 요리",
        reason: "소주와 함께 먹기 좋은 메뉴입니다.",
        ingredients: ["낙지", "양파", "대파", "고추장", "고춧가루", "다진마늘", "설탕"],
        steps: [
            { text: "낙지를 소금으로 문질러 손질합니다.", img: "" },
            { text: "양념장을 만들어 버무립니다.", img: "" },
            { text: "팬에 빠르게 볶아 완성합니다.", img: "" }
        ]
    },
    {
        id: 99,
        target: "아이 가정",
        category: "양식",
        title: "마카로니 앤 치즈",
        img: "images/마카로니앤치즈.jpg",
        difficulty: 1,
        popularity: 93,
        time: "25분",
        desc: "고소하고 크리미한 치즈 파스타",
        reason: "아이들이 거부감 없이 좋아하는 메뉴입니다.",
        ingredients: ["마카로니", "체다치즈", "우유", "버터", "밀가루", "소금"],
        steps: [
            { text: "마카로니를 삶아 준비합니다.", img: "" },
            { text: "버터와 밀가루로 루를 만들고 우유를 넣습니다.", img: "" },
            { text: "치즈를 녹여 면과 섞어 완성합니다.", img: "" }
        ]
    },
    {
        id: 100,
        target: "전체",
        category: "한식",
        title: "감자채볶음",
        img: "images/감자채볶음.jpg",
        difficulty: 1,
        popularity: 85,
        time: "20분",
        desc: "아삭한 감자 채 볶음",
        reason: "간단하면서도 밥과 잘 어울리는 반찬입니다.",
        ingredients: ["감자", "당근", "양파", "식용유", "소금", "참기름"],
        steps: [
            { text: "감자와 당근을 채 썹니다.", img: "" },
            { text: "팬에 볶아 익힙니다.", img: "" },
            { text: "소금과 참기름으로 간해 완성합니다.", img: "" }
        ]
    },

    // --- 신규 10분 미만 초간단 레시피 10종 (101 ~ 110) ---
    {
        id: 101,
        target: "1인 가구",
        category: "한식",
        title: "간장계란밥",
        img: "images/간장계란밥.jpg",
        difficulty: 1,
        popularity: 98,
        time: "5분",
        desc: "따뜻한 밥에 반숙 계란과 버터, 간장을 비빈 초스피드 한 끼",
        reason: "불 앞에서 5분이면 완성되는 자취생 대표 소울푸드입니다.",
        ingredients: ["밥", "달걀", "간장", "버터", "참기름", "김가루"],
        steps: [
            { text: "팬에 식용유를 두르고 달걀을 반숙으로 부칩니다.", img: "" },
            { text: "따뜻한 밥 위에 버터 한 조각과 반숙 계란후라이를 올립니다.", img: "" },
            { text: "간장 1큰술과 참기름 1큰술, 김가루를 뿌려 잘 비벼 먹습니다.", img: "" }
        ]
    },
    {
        id: 102,
        target: "1인 가구",
        category: "한식",
        title: "전자레인지 계란찜",
        img: "images/계란찜.jpg",
        difficulty: 1,
        popularity: 92,
        time: "6분",
        desc: "냄비 없이 전자레인지로 뚝딱 만드는 포슬포슬 계란찜",
        reason: "설거지 부담 없이 6분 만에 따뜻한 국물 반찬을 곁들일 수 있습니다.",
        ingredients: ["달걀", "물", "대파", "소금", "새우젓", "참기름"],
        steps: [
            { text: "전자레인지용 그릇에 달걀 3개를 풀고 동량의 물을 섞습니다.", img: "" },
            { text: "새우젓이나 소금으로 간을 맞추고 송송 썬 대파를 넣습니다.", img: "" },
            { text: "랩을 씌워 포크로 구멍을 몇 개 낸 뒤 전자레인지에서 4분간 돌립니다.", img: "" },
            { text: "꺼낸 직후 참기름을 한 방울 떨어뜨려 완성합니다.", img: "" }
        ]
    },
    {
        id: 103,
        target: "부모님",
        category: "한식",
        title: "오이무침",
        img: "images/오이무침.jpg",
        difficulty: 1,
        popularity: 88,
        time: "7분",
        desc: "아삭아삭한 식감이 살아있는 새콤매콤 즉석 밑반찬",
        reason: "불을 쓰지 않고 7분 만에 입맛을 돋우는 반찬을 만들 수 있습니다.",
        ingredients: ["오이", "고춧가루", "식초", "설탕", "간장", "다진마늘", "참기름", "깨"],
        steps: [
            { text: "오이를 깨끗이 씻어 반으로 가른 뒤 어슷하게 썹니다.", img: "" },
            { text: "고춧가루, 식초, 설탕, 간장, 다진마늘을 섞어 양념장을 만듭니다.", img: "" },
            { text: "오이에 양념장을 넣고 가볍게 버무린 뒤 참기름과 깨를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 104,
        target: "1인 가구",
        category: "일식",
        title: "명란 아보카도 덮밥",
        img: "images/명란아보카도덮밥.jpg",
        difficulty: 1,
        popularity: 94,
        time: "6분",
        desc: "짭조름한 명란과 부드러운 아보카도의 완벽한 조화",
        reason: "별다른 조리 없이 재료를 썰어 올리기만 하면 카페 덮밥이 완성됩니다.",
        ingredients: ["밥", "명란젓", "아보카도", "달걀", "김", "참기름", "깨"],
        steps: [
            { text: "아보카도는 껍질과 씨를 제거하고 먹기 좋은 크기로 썹니다.", img: "" },
            { text: "명란젓은 껍질을 벗겨 알만 긁어내고 달걀은 반숙으로 익힙니다.", img: "" },
            { text: "밥 위에 아보카도, 명란, 계란, 김가루를 올리고 참기름을 둘러 완성합니다.", img: "" }
        ]
    },
    {
        id: 105,
        target: "1인 가구",
        category: "일식",
        title: "냉모밀 (자루소바)",
        img: "images/냉모밀.jpg",
        difficulty: 1,
        popularity: 91,
        time: "8분",
        desc: "시원한 쯔유 육수에 쫄깃한 메밀면을 찍어 먹는 별미",
        reason: "면만 삶으면 8분 만에 더위를 식혀주는 한 끼가 됩니다.",
        ingredients: ["메밀면", "쯔유", "물", "무", "대파", "와사비", "김가루"],
        steps: [
            { text: "끓는 물에 메밀면을 넣고 4~5분간 삶은 뒤 찬물에 바락바락 헹굽니다.", img: "" },
            { text: "시판 쯔유와 차가운 물을 1:3 비율로 섞어 육수를 만듭니다.", img: "" },
            { text: "간 무, 송송 썬 대파, 와사비, 김가루를 곁들여 시원하게 즐깁니다.", img: "" }
        ]
    },
    {
        id: 106,
        target: "전체",
        category: "중식",
        title: "오이탕탕이",
        img: "images/오이탕탕이.jpg",
        difficulty: 1,
        popularity: 90,
        time: "6분",
        desc: "칼등으로 두드려 양념이 쏙 배어든 중식 스타일 오이 냉채",
        reason: "기름진 중식이나 고기 요리에 곁들이기 좋은 초간단 사이드 메뉴입니다.",
        ingredients: ["오이", "다진마늘", "간장", "식초", "설탕", "고추기름", "깨"],
        steps: [
            { text: "오이를 칼등이나 방망이로 가볍게 두드려 으깬 뒤 한입 크기로 자릅니다.", img: "" },
            { text: "다진마늘, 간장, 식초, 설탕, 고추기름을 섞어 소스를 만듭니다.", img: "" },
            { text: "오이와 소스를 골고루 버무린 뒤 통깨를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 107,
        target: "아이 가정",
        category: "중식",
        title: "게살 계란스프",
        img: "images/게살계란스프.jpg",
        difficulty: 1,
        popularity: 89,
        time: "8분",
        desc: "부드러운 계란과 맛살이 어우러진 따뜻한 중식 스프",
        reason: "아이들도 부담 없이 먹기 좋고 8분 만에 완성됩니다.",
        ingredients: ["크래미", "달걀", "치킨스톡", "물", "전분물", "대파", "참기름"],
        steps: [
            { text: "물 400ml에 치킨스톡을 넣고 끓이면서 결대로 찢은 크래미를 넣습니다.", img: "" },
            { text: "전분물을 조금씩 부어 걸쭉하게 농도를 맞춥니다.", img: "" },
            { text: "풀어놓은 달걀을 빙 둘러 붓고 대파와 참기름을 넣어 마무리합니다.", img: "" }
        ]
    },
    {
        id: 108,
        target: "아이 가정",
        category: "양식",
        title: "햄치즈 에그 토스트",
        img: "images/햄치즈토스트.jpg",
        difficulty: 1,
        popularity: 95,
        time: "7분",
        desc: "바삭하게 구운 식빵 사이에 촉촉한 계란과 치즈를 넣은 브런치",
        reason: "아침 등교·출근 전 7분 만에 든든하게 챙겨 먹을 수 있습니다.",
        ingredients: ["식빵", "달걀", "슬라이스치즈", "슬라이스햄", "버터", "케첩", "설탕"],
        steps: [
            { text: "팬에 버터를 녹이고 식빵 두 장을 앞뒤로 노릇하게 굽습니다.", img: "" },
            { text: "달걀을 부치고 햄을 살짝 구워 준비합니다.", img: "" },
            { text: "식빵 위에 계란, 치즈, 햄을 올리고 케첩과 설탕을 살짝 뿌려 덮어줍니다.", img: "" }
        ]
    },
    {
        id: 109,
        target: "전체",
        category: "양식",
        title: "참치 크래커 카나페",
        img: "images/참치카나페.jpg",
        difficulty: 1,
        popularity: 87,
        time: "5분",
        desc: "바삭한 크래커 위에 참치마요와 치즈를 올린 핑거푸드",
        reason: "불을 전혀 쓰지 않고 5분 만에 근사한 간식이나 안주를 만들 수 있습니다.",
        ingredients: ["크래커", "참치캔", "마요네즈", "양파", "슬라이스치즈", "파슬리"],
        steps: [
            { text: "기름을 뺀 참치에 다진 양파와 마요네즈를 넣고 섞습니다.", img: "" },
            { text: "크래커 위에 4등분한 슬라이스치즈를 올립니다.", img: "" },
            { text: "참치마요를 한 스푼씩 올리고 파슬리를 뿌려 완성합니다.", img: "" }
        ]
    },
    {
        id: 110,
        target: "전체",
        category: "야외/캠핑",
        title: "캠핑 스모어 딥",
        img: "images/스모어딥.jpg",
        difficulty: 1,
        popularity: 93,
        time: "7분",
        desc: "녹인 초콜릿과 구운 마시멜로를 크래커에 찍어 먹는 캠핑 디저트",
        reason: "캠핑장 그리들이나 팬에서 7분이면 완성되는 달콤한 별미입니다.",
        ingredients: ["마시멜로", "초콜릿", "크래커", "버터"],
        steps: [
            { text: "작은 팬에 버터를 살짝 바르고 초콜릿을 바닥에 깔아줍니다.", img: "" },
            { text: "초콜릿 위에 마시멜로를 빈틈없이 올립니다.", img: "" },
            { text: "약불에서 뚜껑을 덮고 마시멜로가 노릇하게 녹을 때까지 5분간 익혀 크래커에 찍어 먹습니다.", img: "" }
        ]
    }
];
let myFridgeItems = [];
let currentTarget = "전체";
let currentCategory = "전체";
let currentDifficulty = "전체";
let currentTime = "전체";
let lastAiRecipe = null; 

// ==========================================
// 비로그인(게스트) 로그인 유도 유틸리티
// ==========================================
function requireLogin(message = "로그인이 필요한 기능입니다.") {
    if (!auth.currentUser) {
        if (confirm(`${message}\n로그인 또는 회원가입 페이지로 이동하시겠습니까?`)) {
            window.location.href = "login.html";
        }
        return false;
    }
    return true;
}

// ==========================================
// 2. 인증 관리 (로그인 / 회원가입 / 로그아웃)
// ==========================================
function doSignup() {
    const email = document.getElementById('regEmail')?.value.trim() || "";
    const pw = document.getElementById('regPw')?.value || "";
    const pwConfirm = document.getElementById('regPwConfirm')?.value || "";
    const userNameInput = (document.getElementById('regUsername')?.value || "").trim();
    const userId = (document.getElementById('regUserId')?.value || "").trim();
    const name = (document.getElementById('regName')?.value || "").trim();
    const birthdate = document.getElementById('regBirthdate')?.value || "";
    const privacyConsent = document.getElementById('regPrivacyConsent')?.checked || false;

    if (!userNameInput || !userId || !name || !birthdate || !email || !pw || !pwConfirm) {
        alert("모든 항목을 입력해 주세요.");
        return;
    }
    if (!privacyConsent) {
        alert("개인정보 수집 및 이용에 동의해 주세요.");
        return;
    }
    if (pw !== pwConfirm) {
        alert("비밀번호가 서로 일치하지 않습니다.");
        return;
    }
    if (pw.length < 6) {
        alert("비밀번호는 최소 6자리 이상이어야 합니다.");
        return;
    }
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(userId)) {
        alert("아이디는 영문, 숫자, _ 만 사용하며 3~20자로 입력해 주세요.");
        return;
    }

    db.collection("users").where("userId", "==", userId).limit(1).get()
        .then((snapshot) => {
            if (!snapshot.empty) {
                alert("이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.");
                return Promise.reject(new Error("duplicate-userid"));
            }
            return auth.createUserWithEmailAndPassword(email, pw);
        })
        .then((userCredential) => {
            if (!userCredential) return;
            const user = userCredential.user;

            return Promise.all([
                user.updateProfile({ displayName: userNameInput }),
                db.collection("users").doc(user.uid).set({
                    userName: userNameInput,
                    nickname: userNameInput,
                    userId: userId,
                    name: name,
                    birthdate: birthdate,
                    email: email,
                    privacyConsent: true,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                })
            ]);
        })
        .then(() => {
            if (!auth.currentUser) return;
            alert("회원가입이 완료되었습니다!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            if (error.message === "duplicate-userid") return;
            console.error("회원가입 에러:", error);
            if (error.code === "auth/weak-password") {
                alert("비밀번호는 최소 6자리 이상이어야 합니다.");
            } else if (error.code === "auth/email-already-in-use") {
                alert("이미 가입된 이메일 주소입니다.");
            } else if (error.code === "auth/invalid-email") {
                alert("올바른 이메일 형식이 아닙니다.");
            } else {
                alert("회원가입 실패: " + (error.message || "알 수 없는 오류"));
            }
        });
}

function doLogin() {
    const inputId = document.getElementById('loginId').value.trim();
    const pw = document.getElementById('loginPw').value;
    
    if (!inputId || !pw) { 
        alert("아이디와 비밀번호를 모두 입력해 주세요."); 
        return; 
    }

    const loginBtn = document.querySelector('#login-section .btn-auth-submit');
    if (loginBtn) {
        loginBtn.disabled = true;
        loginBtn.innerText = "로그인 중...";
    }

    // 입력값이 '@'를 포함하면 이메일로 바로 로그인, 아니면 Firestore에서 userId로 이메일 조회
    const findEmailPromise = inputId.includes('@')
        ? Promise.resolve(inputId)
        : db.collection("users").where("userId", "==", inputId).limit(1).get()
            .then((snapshot) => {
                if (snapshot.empty) {
                    return Promise.reject(new Error("user-not-found"));
                }
                return snapshot.docs[0].data().email;
            });

    findEmailPromise
        .then((email) => {
            return auth.signInWithEmailAndPassword(email, pw);
        })
        .then(() => { 
            window.location.href = "index.html"; 
        })
        .catch((error) => {
            console.error("로그인 에러:", error);
            if (error.message === "user-not-found" || error.code === "auth/user-not-found") {
                alert("존재하지 않는 아이디입니다.");
            } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
                alert("비밀번호가 올바르지 않습니다.");
            } else {
                alert("로그인 실패: 아이디 또는 비밀번호를 확인해 주세요.");
            }
        })
        .finally(() => {
            if (loginBtn) {
                loginBtn.disabled = false;
                loginBtn.innerText = "로그인하기";
            }
        });
}

function doLogout() {
    if (confirm("로그아웃 하시겠습니까?")) {
        auth.signOut().then(() => { window.location.href = "index.html"; });
    }
}

// ==========================================
// 3. 필터 및 엔터 키 이벤트 매핑
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const targetButtons = document.querySelectorAll("#targetFilter .filter-btn");
    targetButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            currentTarget = this.getAttribute("data-target");
            targetButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            renderRecipes();
        });
    });

    const categoryButtons = document.querySelectorAll("#categoryFilter .filter-btn");
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            currentCategory = this.getAttribute("data-category");
            categoryButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            renderRecipes();
        });
    });

    const difficultyButtons = document.querySelectorAll("#difficultyFilter .filter-btn");
    difficultyButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            currentDifficulty = this.getAttribute("data-difficulty");
            difficultyButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            renderRecipes();
        });
    });

    document.querySelector(".btn-search")?.addEventListener("click", renderRecipes);
    document.getElementById("searchInput")?.addEventListener("keypress", (e) => {
        if(e.key === "Enter") renderRecipes();
    });

    initTheme();
});

// ==========================================
// 4. 냉장고 데이터 실시간 연동 및 필터링 알고리즘
// ==========================================
function addIngredient() {
    if (!requireLogin("냉장고에 재료를 추가하려면 로그인이 필요합니다.")) return;
    const input = document.getElementById('ingInput');
    const user = auth.currentUser;
    if (!input.value || !user) return;

    const forbiddenList = [
        "손가락", "발가락", "눈알", "머리카락", "가발", "손톱", "발톱", 
        "사람", "인간", "인육", "시체", "독약", "유리", "벽돌",
        "키보드", "휴대폰", "스마트폰", "마우스", "모니터"
    ];
    const rawItems = input.value.split(',').map(item => item.trim()).filter(item => item.length > 0);
    const hasForbidden = rawItems.some(item => forbiddenList.some(w => item.replace(/\s+/g, "").includes(w)));
    
    if (hasForbidden) {
        alert("⚠️ 요리 재료로 적합하지 않은 유해 물품은 추가할 수 없습니다!");
        input.value = ""; return;
    }

    rawItems.forEach(itemName => {
        db.collection("users").doc(user.uid).collection("fridge").add({
            name: itemName, timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
    });
    input.value = "";
}

window.addQuickIngredient = function(itemName) {
    if (!requireLogin("냉장고에 재료를 추가하려면 로그인이 필요합니다.")) return;
    const user = auth.currentUser;
    
    if (myFridgeItems.includes(itemName)) {
        alert(`이미 내 냉장고에 [${itemName}] 재료가 보관되어 있습니다!`);
        return;
    }

    db.collection("users").doc(user.uid).collection("fridge").add({
        name: itemName, timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
}

function deleteIngredient(id) {
    const user = auth.currentUser;
    if (!user) return;
    db.collection("users").doc(user.uid).collection("fridge").doc(id).delete();
}

function getMatchRate(recipeIngredients) {
    if (myFridgeItems.length === 0) return 0;
    const matches = recipeIngredients.filter(need => myFridgeItems.some(mine => mine.includes(need) || need.includes(mine)));
    return Math.round((matches.length / recipeIngredients.length) * 100);
}

function renderRecipes() {
    const grid = document.getElementById('recipeGrid');
    const countDisplay = document.getElementById('resultCount');
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || "";
    if (!grid) return;

    let filtered = recipes.filter(r => {
        const targetMatch = (currentTarget === "전체" || r.target === "전체" || r.target === currentTarget);
        const categoryMatch = (currentCategory === "전체" || r.category === currentCategory);
        const difficultyMatch = (currentDifficulty === "전체" || String(r.difficulty) === String(currentDifficulty));

        let timeMatch = true;
        if (currentTime !== "전체") {
            const recipeMinutes = parseInt(String(r.time || "").replace(/[^0-9]/g, ""), 10) || 999;
            if (currentTime === "UNDER_10") {
                timeMatch = recipeMinutes < 10;
            } else if (currentTime === "UNDER_20") {
                timeMatch = recipeMinutes < 20;
            } else if (currentTime === "OVER_30") {
                timeMatch = recipeMinutes >= 30;
            }
        }

        const searchMatch = r.title.toLowerCase().includes(searchTerm) || r.desc.toLowerCase().includes(searchTerm);

        return targetMatch && categoryMatch && difficultyMatch && timeMatch && searchMatch;
    });

    const scoredRecipes = filtered.map(r => ({ ...r, matchRate: getMatchRate(r.ingredients) }));
    scoredRecipes.sort((a, b) => b.matchRate - a.matchRate || b.popularity - a.popularity);

    grid.innerHTML = "";
    if (countDisplay) countDisplay.innerText = scoredRecipes.length;

    if (scoredRecipes.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #a8a29e;">
                <i class="fas fa-utensils" style="font-size: 3rem; margin-bottom: 15px; color: #fdba74;"></i>
                <p style="font-size: 1.1rem; font-weight: 500; margin: 0;">매칭되는 추천 레시피가 없습니다.</p>
            </div>`;
        return;
    }

    scoredRecipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.onclick = () => openModal(recipe.id);
        const aiBadge = recipe.matchRate > 0 
            ? `<span class="ai-match" style="background:#ff6b6b; color:white; padding:2px 8px; border-radius:4px;"><i class="fas fa-robot"></i> AI 추천 ${recipe.matchRate}%</span>`
            : `<span class="ai-match"><i class="fas fa-check-circle"></i> AI 추천</span>`;

        card.innerHTML = `
            <div class="card-img-wrapper"><img src="${recipe.img}" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'"></div>
            <div class="recipe-info">
                <div class="badge-group">${aiBadge} <span class="household-badge">${recipe.target}</span></div>
                <h3>${recipe.title}</h3>
                <p class="recipe-desc">${recipe.desc}</p>
                <div class="card-footer">
                    <span><i class="far fa-clock"></i> ${recipe.time}</span>
                    <span><i class="fas fa-fire" style="color:#ea580c;"></i> 난이도: ${'⭐'.repeat(recipe.difficulty)}</span>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

function loadIngredients() {
    const user = auth.currentUser;
    if (!user) return;
    if (window._fridgeUnsubscribe) window._fridgeUnsubscribe();

    window._fridgeUnsubscribe = db.collection("users").doc(user.uid).collection("fridge").orderBy("timestamp", "desc").onSnapshot((snapshot) => {
        myFridgeItems = [];
        const listDiv = document.getElementById('myFridgeList');
        if (!listDiv) return;
        listDiv.innerHTML = "";
        snapshot.forEach((doc) => {
            const data = doc.data();
            myFridgeItems.push(data.name);
            listDiv.innerHTML += `
                <div class="ingredient-tag">
                    <span>${data.name}</span>
                    <i class="fas fa-times" onclick="deleteIngredient('${doc.id}')" style="cursor:pointer; margin-left:8px;"></i>
                </div>`;
        });

        const countEl = document.getElementById('fridgeCount');
        if (countEl) countEl.innerText = `(${snapshot.size})`;

        renderRecipes();
    });
}

// ==========================================
// 5. 저장된 AI 레시피 + 스크랩 유저 레시피 통합 로드 및 삭제
// ==========================================
let cachedFavoriteItems = [];
let cachedScrapItems = [];

function getEntryTime(timestamp) {
    if (!timestamp) return 0;
    if (typeof timestamp.toMillis === 'function') return timestamp.toMillis();
    if (typeof timestamp.seconds === 'number') return timestamp.seconds * 1000;
    return Number(timestamp) || 0;
}

function renderMergedSavedRecipes() {
    const listDiv = document.getElementById('savedRecipesList');
    const countEl = document.getElementById('savedCount');
    if (!listDiv) return;

    const merged = [...cachedFavoriteItems, ...cachedScrapItems].sort((a, b) => {
        return getEntryTime(b.timestamp) - getEntryTime(a.timestamp);
    });

    if (countEl) countEl.innerText = `(${merged.length})`;
    listDiv.innerHTML = "";

    if (merged.length === 0) {
        listDiv.innerHTML = `
            <div style="text-align: center; padding: 20px 10px; color: var(--text-muted, #a8a29e);">
                <i class="far fa-bookmark" style="font-size: 1.5rem; margin-bottom: 8px; display: block; color: #fdba74;"></i>
                <p style="font-size: 0.85rem; margin: 0; line-height: 1.5;">
                    ${auth.currentUser ? '저장된 레시피가 없습니다.<br>AI 추천이나 유저 레시피를 저장해 보세요.' : '로그인하면 레시피 찜 및 스크랩 목록을 확인할 수 있습니다.'}
                </p>
            </div>`;
        return;
    }

    merged.forEach((entry) => {
        const { source, id, data } = entry;
        const isUserRecipe = source === 'scrap';

        const item = document.createElement('div');
        item.style.cssText = "display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 12px; background: var(--bg-card, #ffffff); border: 1px solid var(--border-color, #e7e5e4); border-radius: 8px; box-shadow: 0 1px 2px rgba(0,0,0,0.05);";

        const leftWrap = document.createElement('div');
        leftWrap.style.cssText = "display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; cursor: pointer;";
        leftWrap.onclick = () => {
            if (isUserRecipe && typeof openScrapModal === 'function') {
                openScrapModal(id);
            } else {
                openFavoriteModal(id, data.title || '제목 없음', data.content || '', data.rawText || '');
            }
        };

        const titleSpan = document.createElement('span');
        titleSpan.style.cssText = "font-weight: 600; color: #ea580c; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;";
        titleSpan.innerHTML = `${isUserRecipe ? '📌' : '❤️'} ${data.title || '제목 없음'}`;
        leftWrap.appendChild(titleSpan);

        if (isUserRecipe) {
            const badge = document.createElement('span');
            badge.className = 'user-recipe-badge';
            badge.innerText = '유저';
            leftWrap.appendChild(badge);
        }

        const deleteIcon = document.createElement('i');
        deleteIcon.className = "fas fa-trash-alt";
        deleteIcon.style.cssText = "cursor: pointer; color: #ef4444; font-size: 0.85rem; flex-shrink: 0;";
        deleteIcon.title = "삭제";
        deleteIcon.onclick = (e) => {
            e.stopPropagation();
            if (isUserRecipe) {
                removeScrap(id);
            } else {
                deleteFavorite(id);
            }
        };

        item.appendChild(leftWrap);
        item.appendChild(deleteIcon);
        listDiv.appendChild(item);
    });
}

function loadFavorites() {
    loadMyScraps();
}

function loadMyScraps() {
    const user = auth.currentUser;
    if (!user) return;

    if (window._favUnsubscribe) window._favUnsubscribe();
    if (window._scrapUnsubscribe) window._scrapUnsubscribe();

    window._favUnsubscribe = db.collection("users").doc(user.uid)
        .collection("favorites")
        .onSnapshot((snapshot) => {
            cachedFavoriteItems = snapshot.docs.map((doc) => {
                const d = doc.data();
                return {
                    source: 'favorite',
                    id: doc.id,
                    data: d,
                    timestamp: d.timestamp || d.createdAt || 0
                };
            });
            renderMergedSavedRecipes();
        }, (err) => {
            console.error("favorites 로드 오류:", err);
        });

    window._scrapUnsubscribe = db.collection("users").doc(user.uid)
        .collection("scraps")
        .onSnapshot((snapshot) => {
            cachedScrapItems = snapshot.docs.map((doc) => {
                const d = doc.data();
                return {
                    source: 'scrap',
                    id: doc.id,
                    data: d,
                    timestamp: d.scrapedAt || d.timestamp || d.createdAt || 0
                };
            });
            renderMergedSavedRecipes();
        }, (err) => {
            console.error("scraps 로드 오류:", err);
        });
}

window.removeScrap = function(scrapId) {
    if (!confirm("스크랩한 유저 레시피를 삭제하시겠습니까?")) return;
    const user = auth.currentUser;
    if (!user) return;
    db.collection("users").doc(user.uid).collection("scraps").doc(scrapId).delete()
        .then(() => alert("스크랩이 취소되었습니다."));
};

window.deleteFavorite = function(id) {
    if (!confirm("이 레시피를 즐겨찾기에서 삭제하시겠습니까?")) return;
    const user = auth.currentUser;
    if (!user) return;
    db.collection("users").doc(user.uid).collection("favorites").doc(id).delete()
        .then(() => alert("삭제되었습니다."));
};

window.openFavoriteModal = function(id, title, content, rawText) {
    const modal = document.getElementById('recipeModal');
    const modalBody = document.getElementById('modalBody');
    if (!modal || !modalBody) return;

    window.lastAiRecipe = { title: title, formattedText: content, rawText: rawText };

    modalBody.innerHTML = `
        <div style="border-bottom: 2px solid #ea580c; padding-bottom: 12px; margin-bottom: 16px;">
            <h2 style="margin: 0; font-size: 1.4rem;">❤️ 저장된 레시피: ${title}</h2>
            <div style="margin-top: 12px;">
                <button onclick="copyAiRecipe()" style="background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer;"><i class="far fa-copy"></i> 레시피 복사</button>
            </div>
        </div>
        <div style="line-height: 1.7; font-size: 0.95rem; max-height: 60vh; overflow-y: auto; padding-right: 8px;">${content}</div>`;
    modal.style.display = "flex";
};

function openScrapModal(scrapId) {
    const user = auth.currentUser;
    if (!user) return;

    db.collection("users").doc(user.uid).collection("scraps").doc(scrapId).get()
        .then((doc) => {
            if (!doc.exists) {
                alert("스크랩한 글을 찾을 수 없습니다.");
                return;
            }
            const data = doc.data();
            const modal = document.getElementById('recipeModal');
            const modalBody = document.getElementById('modalBody');

            let imageHtml = "";
            if (data.imageUrl) {
                imageHtml = `
                    <img src="${data.imageUrl}" 
                         style="width:100%; max-height:260px; object-fit:cover; border-radius:10px; margin-bottom:16px;">
                `;
            }

            modalBody.innerHTML = `
                <div style="border-bottom: 2px solid #ea580c; padding-bottom: 12px; margin-bottom: 16px;">
                    <h2 style="margin: 0; font-size: 1.35rem;">❤️ ${data.title}</h2>
                    <div style="margin-top: 6px; font-size: 0.9rem; color: var(--text-muted);">
                        ${data.nickname || '익명'} · 스크랩한 레시피
                    </div>
                </div>
                ${imageHtml}
                <div style="line-height: 1.7; font-size: 0.95rem; white-space: pre-wrap;">
                    ${data.content || ''}
                </div>
            `;
            modal.style.display = "flex";
        })
        .catch(err => {
            console.error(err);
            alert("불러오기 실패");
        });
}

// ==========================================
// 상태 감시 및 게스트/회원 UI 전환 엔진
// ==========================================
auth.onAuthStateChanged((user) => {
    const nameDisplay = document.getElementById('userDisplayName');
    const guestUI = document.getElementById('guestUI');
    const loggedInUI = document.getElementById('loggedInUI');
    const isAppPage = document.getElementById('app-page') !== null;

    if (user) {
        if (guestUI) guestUI.style.display = "none";
        if (loggedInUI) loggedInUI.style.display = "flex";

        if (nameDisplay) {
            db.collection("users").doc(user.uid).onSnapshot((doc) => {
                if (doc.exists && doc.data().nickname) {
                    nameDisplay.innerText = `${doc.data().nickname}님 환영합니다!`;
                } else if (user.displayName) {
                    nameDisplay.innerText = `${user.displayName}님 환영합니다!`;
                } else {
                    nameDisplay.innerText = `${user.email.split('@')[0]}님 환영합니다!`;
                }
            }, () => {
                const backupName = user.displayName ? user.displayName : user.email.split('@')[0];
                nameDisplay.innerText = `${backupName}님 환영합니다!`;
            });
        }
        if (isAppPage) { 
            loadIngredients(); 
            loadFavorites(); 
            loadCommunityPosts();
        }
    } else {
        // 비로그인(게스트) 상태: 로그인 페이지로 쫓아내지 않고 둘러보기 허용
        if (guestUI) guestUI.style.display = "flex";
        if (loggedInUI) loggedInUI.style.display = "none";
        if (nameDisplay) nameDisplay.innerText = "게스트 모드";

        myFridgeItems = [];
        cachedFavoriteItems = [];
        cachedScrapItems = [];

        if (isAppPage) {
            const fridgeList = document.getElementById('myFridgeList');
            const fridgeCount = document.getElementById('fridgeCount');
            if (fridgeList) {
                fridgeList.innerHTML = `<p style="font-size:0.82rem; color:var(--text-muted); text-align:center; padding:10px 0;">로그인 후 냉장고 재료를 저장할 수 있습니다.</p>`;
            }
            if (fridgeCount) fridgeCount.innerText = "(0)";

            renderMergedSavedRecipes();
            renderRecipes();
            loadCommunityPosts();
        }
    }
});

// ==========================================
// 정적 레시피 모달 제어
// ==========================================
window.openModal = function(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    const stepsHtml = recipe.steps.map((step, idx) => `
    <div style="display:flex; gap:15px; margin-bottom:15px; padding:15px; border-radius:12px; background:#fff7ed; border-left:5px solid #ea580c;">
        <div style="min-width:40px; height:40px; background:#ea580c; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">
            ${idx + 1}
        </div>
        <div style="line-height:1.7; font-size:15px; color:#333;">
            ${step.text}
        </div>
    </div>
    `).join('');

    document.getElementById("modalBody").innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-right: 45px; border-bottom: 2px solid #ea580c; padding-bottom: 12px;">
            <h2 style="margin: 0;">${recipe.title}</h2>
            <button id="btnSaveStatic_${recipe.id}" onclick="saveStaticRecipeToFavorites(${recipe.id})" style="background: #ea580c; color: white; border: none; padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 5px;">
                <i class="far fa-heart"></i> 찜하기
            </button>
        </div>

        <div style="background:#fff5f5;padding:15px;border-radius:10px;margin-bottom:20px;">
            <h4 style="margin-top:0; color:#ff6b6b;">🤖 AI 추천 이유</h4>
            <p style="color:#333; margin:0;">${recipe.reason}</p>
        </div>

        <h3 style="margin-bottom:10px;">재료</h3>
        <p style="margin-bottom:25px;">${recipe.ingredients.join(", ")}</p>

        <h3>🍳 조리 순서</h3>
        ${stepsHtml}
    `;

    document.getElementById("recipeModal").style.display = "flex";
}

window.saveStaticRecipeToFavorites = function(id) {
    if (!requireLogin("레시피를 찜하려면 로그인이 필요합니다.")) return;
    const user = auth.currentUser;

    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    const saveBtn = document.getElementById(`btnSaveStatic_${recipe.id}`);
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> 저장 중...`;
    }

    const stepsHtml = recipe.steps.map((step, idx) => `
    <div style="display:flex; gap:15px; margin-bottom:15px; padding:15px; border-radius:12px; background:#fff7ed; border-left:5px solid #ea580c;">
        <div style="min-width:40px; height:40px; background:#ea580c; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">
            ${idx + 1}
        </div>
        <div style="line-height:1.7; font-size:15px; color:#333;">
            ${step.text}
        </div>
    </div>
    `).join('');

    const content = `
        <div style="background:#fff5f5;padding:15px;border-radius:10px;margin-bottom:20px;">
            <h4 style="margin-top:0; color:#ea580c;"><i class="fas fa-info-circle"></i> 메뉴 설명</h4>
            <p style="color:#333; margin:0;">${recipe.desc}</p>
        </div>
        <h3>재료</h3>
        <p>${recipe.ingredients.join(", ")}</p>
        <h3 style="margin-top:25px;">🍳 조리 순서</h3>
        ${stepsHtml}
    `;

    const rawText = `요리명: ${recipe.title}\n재료: ${recipe.ingredients.join(', ')}\n\n[조리 순서]\n${recipe.steps.map((s, idx) => `${idx + 1}.${s.text}`).join('\n')}`;

    db.collection("users").doc(user.uid).collection("favorites").add({
        title: recipe.title,
        content: content,
        rawText: rawText,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        alert("❤️ 찜 목록에 성공적으로 보관되었습니다!");
        if (saveBtn) {
            saveBtn.innerHTML = `<i class="fas fa-heart"></i> 찜 완료`;
            saveBtn.style.background = "#d97706";
        }
    })
    .catch(err => {
        console.error("저장 실패:", err);
        alert("저장 실패");
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = `<i class="far fa-heart"></i> 찜하기`;
        }
    });
}

window.closeModal = function() { document.getElementById('recipeModal').style.display = "none"; }

window.saveAiRecipeToFavorites = function() {
    if (!requireLogin("AI 추천 레시피를 저장하려면 로그인이 필요합니다.")) return;
    const user = auth.currentUser;
    if (!lastAiRecipe) return;

    const saveBtn = document.getElementById('btnSaveFavorite');
    saveBtn.disabled = true;
    saveBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> 저장 중...`;

    db.collection("users").doc(user.uid).collection("favorites").add({
        title: lastAiRecipe.title, content: lastAiRecipe.formattedText, rawText: lastAiRecipe.rawText, timestamp: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        alert("❤️ 북마크에 성공적으로 보관되었습니다!");
        saveBtn.innerHTML = `<i class="fas fa-heart"></i> 저장 완료`;
        saveBtn.style.background = "#d97706";
    })
    .catch(() => { alert("저장 실패"); saveBtn.disabled = false; });
}

// ==========================================
// 6. [REAL AI] 실시간 호출 엔진
// ==========================================
async function askAiChef() {
    if (!requireLogin("AI 셰프 추천 기능을 이용하려면 로그인이 필요합니다.")) return;

    if (!myFridgeItems || myFridgeItems.length === 0) {
        alert("냉장고에 재료를 최소 1개 이상 추가해 주세요!"); return;
    }

    const forbiddenList = ["손가락", "발가락", "눈알", "머리카락", "인간", "독약", "유리", "벽돌", "휴대폰"];
    if (myFridgeItems.some(item => forbiddenList.some(w => item.replace(/\s+/g, "").includes(w)))) {
        alert("⚠️ 경고: 요리에 적합하지 않은 유해 물품이 감지되었습니다."); return;
    }

    const aiButton = document.getElementById('btnAiRecommend');
    const modal = document.getElementById('recipeModal');
    const modalBody = document.getElementById('modalBody');

    const API_KEY = "AQ.Ab8RN6JlMQ90VqmCV0ffyZgK9-eoQ8hLM1gTAE0eYw9rMvpFLw"; 
    const modelName = "gemini-3-flash-preview";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${API_KEY}`;

    aiButton.disabled = true;
    aiButton.innerHTML = `<i class="fas fa-spinner fa-spin"></i> 요리 구상 중...`;

    const promptMessage = `
    사용자의 냉장고 재료 목록: [${myFridgeItems.join(", ")}]
    타겟 고객: ${currentTarget}, 선호 카테고리: ${currentCategory}

    [필수 예외 처리 규칙]
    - 재료 목록에 먹을 수 없는 물건이 있다면 "ERR_NOT_FOOD" 하나만 응답하세요.

    [정상 출력 규칙]
    - 답변 첫 줄은 반드시 "요리명: [이름]" 형태로 작성해 주세요.
    - 요리명, 이유, 재료, 조리 순서 형식을 마크다운 특수 기호 없이 가독성 높게 개행을 사용해 작성해 주세요.
    - 답변의 가장 마지막 줄에는 반드시 "•쇼핑이 필요한 주재료:[재료이름, 재료이름]" 형태로 추가로 필요한 추천 식재료 혹은 핵심 재료를 2~3개 쉼표로 분리하여 명시해 주세요. (예: •쇼핑이 필요한 주재료:[차돌박이, 양파, 버섯])
    `;

    try {
        const response = await fetch(url, {
            method: "POST", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: promptMessage }] }] })
        });
        
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            console.error("구글 API 거절 원인 상세:", errData);
            throw new Error("API 호출 실패");
        }

        const resData = await response.json();
        const aiText = resData.candidates[0].content.parts[0].text.trim();
        
        if (aiText.includes("ERR_NOT_FOOD")) { 
            alert("⚠️ 요리할 수 없는 물건이 포함되어 있습니다!"); 
            return; 
        }

        let extractedTitle = "AI 추천 레시피";
        const titleMatch = aiText.match(/요리명:\s*(.*?)(?:\n|$)/);
        if (titleMatch && titleMatch[1]) extractedTitle = titleMatch[1].replace(/[*#]/g, "").trim();

        let formattedText = aiText
            .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #ea580c; display: inline-block; margin-top: 10px; font-size: 1.05rem;">$1</strong>')
            .replace(/^\* (.*?)$/gm, '• $1')
            .replace(/\n/g, '<br>');

        lastAiRecipe = { title: extractedTitle, formattedText: formattedText, rawText: aiText };

        modalBody.innerHTML = `
            <div style="border-bottom: 2px solid #ea580c; padding-bottom: 12px; margin-bottom: 16px;">
                <h2 style="margin: 0; font-size: 1.4rem;"><i class="fas fa-magic" style="color:#ea580c;"></i> AI 셰프 추천 레시피</h2>
                <div style="margin-top: 12px; display: flex; gap: 8px;">
                    <button id="btnCopyClipboard" onclick="copyAiRecipe()" style="background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer;"><i class="far fa-copy"></i> 복사</button>
                    <button id="btnSaveFavorite" onclick="saveAiRecipeToFavorites()" style="background: #ea580c; color: white; border: none; padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; font-weight: 500; cursor: pointer;"><i class="far fa-heart"></i> 즐겨찾기 저장</button>
                </div>
            </div>
            <div style="line-height: 1.7; font-size: 0.95rem; max-height: 60vh; overflow-y: auto; padding-right: 8px;">${formattedText}</div>`;
        
        modal.style.display = "flex";

    } catch (error) {
        console.error("AI 에러로그상세:", error);
        alert("⏰ 현재 AI 서버 혼잡 유효시간입니다. 잠시 후 다시 시도해 주세요!");
    } finally {
        aiButton.disabled = false;
        aiButton.innerHTML = `<i class="fas fa-robot"></i> AI 셰프에게 추천받기`;
    }
}

function copyAiRecipe() {
    if (!lastAiRecipe || !lastAiRecipe.rawText) return;
    navigator.clipboard.writeText(lastAiRecipe.rawText).then(() => {
        alert("📋 레시피가 클립보드에 복사되었습니다!");
    }).catch(err => {
        alert("복사 실패: " + err);
    });
}

// ==========================================
// 7. 다크 모드(Dark Mode) 컨트롤
// ==========================================
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeToggleBtn');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
        if (btn) btn.innerHTML = `<i class="fas fa-moon"></i>`;
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        if (btn) btn.innerHTML = `<i class="fas fa-sun" style="color:#fdbb2d;"></i>`;
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const btn = document.getElementById('themeToggleBtn');
    if(!btn) return;
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        btn.innerHTML = `<i class="fas fa-sun" style="color:#fdbb2d;"></i>`;
    } else {
        body.classList.remove('dark-theme');
        btn.innerHTML = `<i class="fas fa-moon"></i>`;
    }
}

// ==========================================
// 8. 커뮤니티 + 스크랩 기능 (비로그인 열람 허용)
// ==========================================
function loadCommunityPosts() {
    const list = document.getElementById('communityPostList');
    if (!list) return;

    list.innerHTML = `
        <div style="text-align:center; padding:40px; color:var(--text-muted);">
            <i class="fas fa-spinner fa-spin" style="font-size:1.5rem; margin-bottom:10px;"></i>
            <p>게시글을 불러오는 중...</p>
        </div>`;

    if (window._communityUnsubscribe) {
        window._communityUnsubscribe();
    }

    window._communityUnsubscribe = db.collection("community")
        .orderBy("createdAt", "desc")
        .limit(40)
        .onSnapshot((snapshot) => {
            if (snapshot.empty) {
                list.innerHTML = `
                    <div style="text-align:center; padding:50px 20px; color:var(--text-muted);">
                        <i class="far fa-comment-dots" style="font-size:2.5rem; margin-bottom:12px; display:block; opacity:0.6;"></i>
                        <p style="margin:0; line-height:1.6;">아직 공유된 레시피가 없습니다.<br>첫 번째 레시피를 공유해보세요!</p>
                    </div>`;
                return;
            }

            list.innerHTML = "";
            snapshot.forEach((doc) => {
                const data = doc.data();
                const isMine = auth.currentUser && data.uid === auth.currentUser.uid;
                const dateStr = data.createdAt?.toDate 
                    ? data.createdAt.toDate().toLocaleDateString('ko-KR') 
                    : '';

                const card = document.createElement('div');
                card.style.cssText = `
                    background: var(--bg-card); 
                    border: 1px solid var(--border-color);
                    border-radius: 14px; 
                    padding: 20px; 
                    margin-bottom: 16px;
                    transition: box-shadow 0.2s;
                `;

                let imageHtml = "";
                if (data.imageUrl) {
                    imageHtml = `
                        <img src="${data.imageUrl}" 
                             style="width:100%; max-height:240px; object-fit:cover; border-radius:10px; margin:14px 0; display:block;">
                    `;
                }

                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
                        <div style="flex:1; min-width:0;">
                            <h3 style="margin:0 0 6px 0; font-size:1.15rem; font-weight:700; color:var(--text-main); word-break:break-word;">
                                ${data.title}
                            </h3>
                            <div style="font-size:0.85rem; color:var(--text-muted);">
                                ${data.nickname || '익명'} · ${dateStr}
                            </div>
                        </div>
                        <div style="display:flex; gap:6px; flex-shrink:0;">
                            <button onclick="toggleScrap('${doc.id}', this)" 
                                    class="scrap-btn"
                                    style="background:none; border:none; cursor:pointer; font-size:1.25rem; color:#f43f5e; padding:4px;">
                                <i class="far fa-heart"></i>
                            </button>
                            ${isMine ? `
                                <button onclick="openCommunityEditModal('${doc.id}')" 
                                        style="background:none; border:none; cursor:pointer; color:var(--text-muted); padding:4px;">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="deleteCommunityPost('${doc.id}')" 
                                        style="background:none; border:none; cursor:pointer; color:#ef4444; padding:4px;">
                                    <i class="fas fa-trash"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                    ${imageHtml}
                    <div style="font-size:0.95rem; line-height:1.65; color:var(--text-main); white-space:pre-wrap; margin-top:8px;">
                        ${data.content || ''}
                    </div>
                `;
                list.appendChild(card);
            });
        }, (err) => {
            console.error("커뮤니티 로드 실패:", err);
            list.innerHTML = `
                <div style="text-align:center; padding:40px; color:#ef4444;">
                    게시글을 불러오지 못했습니다. (Firestore 보안 규칙의 community 읽기 권한을 확인해 주세요)
                </div>`;
        });
}

function submitCommunityPost() {
    if (!requireLogin("레시피를 공유하려면 로그인이 필요합니다.")) return;
    const user = auth.currentUser;

    const title = document.getElementById('commTitleInput').value.trim();
    const content = document.getElementById('commContentInput').value.trim();
    const imageInput = document.getElementById('commImageInput');

    if (!title || !content) {
        alert("제목과 내용을 모두 입력해주세요.");
        return;
    }

    const btn = document.querySelector('#communityModal .btn-primary-full');
    if (btn) {
        btn.disabled = true;
        btn.innerText = "등록 중...";
    }

    const finish = (imageUrl = "") => {
        db.collection("users").doc(user.uid).get()
            .then((userDoc) => {
                const nickname = (userDoc.exists && userDoc.data().nickname)
                    ? userDoc.data().nickname
                    : (user.displayName || user.email.split('@')[0]);

                return db.collection("community").add({
                    title,
                    content,
                    imageUrl,
                    uid: user.uid,
                    nickname,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            })
            .then(() => {
                alert("레시피가 성공적으로 공유되었습니다!");
                closeCommunityWriteModal();
                document.getElementById('commTitleInput').value = "";
                document.getElementById('commContentInput').value = "";
                if (imageInput) imageInput.value = "";
            })
            .catch((err) => {
                console.error(err);
                alert("등록에 실패했습니다.");
            })
            .finally(() => {
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = "게시글 등록하기";
                }
            });
    };

    if (imageInput && imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => finish(e.target.result);
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        finish();
    }
}

function openCommunityEditModal(postId) {
    db.collection("community").doc(postId).get()
        .then((doc) => {
            if (!doc.exists) {
                alert("게시글을 찾을 수 없습니다.");
                return;
            }
            const data = doc.data();
            document.getElementById('editPostId').value = postId;
            document.getElementById('editTitleInput').value = data.title || '';
            document.getElementById('editContentInput').value = data.content || '';
            document.getElementById('communityEditModal').style.display = 'flex';
        })
        .catch((err) => {
            console.error(err);
            alert("게시글을 불러오지 못했습니다.");
        });
}

function updateCommunityPost() {
    const id = document.getElementById('editPostId').value;
    const title = document.getElementById('editTitleInput').value.trim();
    const content = document.getElementById('editContentInput').value.trim();
    const imageInput = document.getElementById('editImageInput');

    if (!title || !content) {
        alert("제목과 내용을 입력해주세요.");
        return;
    }

    const btn = document.querySelector('#communityEditModal .btn-primary-full');
    if (btn) {
        btn.disabled = true;
        btn.innerText = "수정 중...";
    }

    const finish = (imageUrl = null) => {
        const updateData = {
            title,
            content,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        if (imageUrl !== null) {
            updateData.imageUrl = imageUrl;
        }

        db.collection("community").doc(id).update(updateData)
            .then(() => {
                alert("수정되었습니다.");
                closeCommunityEditModal();
                if (imageInput) imageInput.value = "";
            })
            .catch((err) => {
                console.error(err);
                alert("수정 실패");
            })
            .finally(() => {
                if (btn) {
                    btn.disabled = false;
                    btn.innerText = "수정 완료하기";
                }
            });
    };

    if (imageInput && imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => finish(e.target.result);
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        finish(null);
    }
}

function deleteCommunityPost(id) {
    if (!confirm("이 게시글을 삭제하시겠습니까?")) return;

    db.collection("community").doc(id).delete()
        .then(() => alert("삭제되었습니다."))
        .catch((err) => {
            console.error(err);
            alert("삭제 실패");
        });
}

function toggleScrap(postId, btn) {
    if (!requireLogin("레시피를 스크랩하려면 로그인이 필요합니다.")) return;
    const user = auth.currentUser;

    const scrapRef = db.collection("users").doc(user.uid).collection("scraps").doc(postId);

    scrapRef.get().then((doc) => {
        if (doc.exists) {
            return scrapRef.delete().then(() => {
                if (btn) btn.innerHTML = `<i class="far fa-heart"></i>`;
                alert("스크랩이 취소되었습니다.");
            });
        } else {
            return db.collection("community").doc(postId).get().then((postDoc) => {
                if (!postDoc.exists) {
                    alert("게시글을 찾을 수 없습니다.");
                    return;
                }
                const data = postDoc.data();
                return scrapRef.set({
                    title: data.title,
                    content: data.content,
                    imageUrl: data.imageUrl || "",
                    nickname: data.nickname || "",
                    scrapedAt: firebase.firestore.FieldValue.serverTimestamp()
                }).then(() => {
                    if (btn) btn.innerHTML = `<i class="fas fa-heart" style="color:#f43f5e;"></i>`;
                    alert("스크랩되었습니다! '내가 저장한 레시피'에서 확인해 보세요.");
                });
            });
        }
    }).catch((err) => {
        console.error("스크랩 처리 오류:", err);
        alert("스크랩 처리 중 오류가 발생했습니다.");
    });
}

// ==========================================
// 9. 조리 시간 슬라이더 (10분미만 / 20분미만 / 30분이상)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const timeRangeInput = document.getElementById('cookingTimeRange');
    const timeDisplayBadge = document.getElementById('timeDisplay');

    if (!timeRangeInput) return;

    const timeLabels = ["전체 시간", "10분 미만", "20분 미만", "30분 이상"];
    const timeValues = ["전체", "UNDER_10", "UNDER_20", "OVER_30"];

    timeRangeInput.addEventListener('input', (e) => {
        const idx = Number(e.target.value);
        currentTime = timeValues[idx] || "전체";

        if (timeDisplayBadge) {
            timeDisplayBadge.innerText = timeLabels[idx] || "전체 시간";
        }
        renderRecipes();
    });
});