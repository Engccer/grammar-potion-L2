const GRAMMAR_DATA = {
  lesson: 2,
  title: "Grammar Potion Lab",
  subtitle: "현재진행형 & 조동사 can, will",
  chapters: [
    // ===== CHAPTER 1: 현재진행형 =====
    {
      id: 1,
      name: "Potion of Progress",
      nameKo: "진행의 물약",
      topic: "현재진행형",
      potionColor: "#20b2aa", // light sea green
      recipe: [
        {
          step: 1,
          title: "기본 개념",
          titleEn: "What is the Present Progressive?",
          content: "현재진행형이란 <em>지금 일시적으로 진행 중인 동작</em>을 나타내며, <strong>'~하고 있다'</strong>, <strong>'~하는 중이다'</strong>라고 해석합니다. 현재진행형은 <strong>「be동사의 현재형(am/are/is) + 동사원형-ing」</strong>의 형태로 나타내며, be동사는 주어의 인칭과 수에 따라 달라집니다.",
          examples: [
            { en: "Kevin <u>is watching</u> TV.", ko: "Kevin은 TV를 보고 있습니다.", highlight: "is watching" },
            { en: "I <u>am cleaning</u> my room.", ko: "나는 내 방을 청소하고 있습니다.", highlight: "am cleaning" },
            { en: "She <u>is doing</u> her homework.", ko: "그녀는 자신의 숙제를 하는 중입니다.", highlight: "is doing" },
            { en: "They <u>are listening</u> to music.", ko: "그들은 음악을 듣는 중입니다.", highlight: "are listening" }
          ],
          audioKey: "recipe_prog_1"
        },
        {
          step: 2,
          title: "현재진행형 만드는 법",
          titleEn: "How to Make -ing Forms",
          content: "동사에 <strong>-ing</strong>를 붙일 때 철자가 변하는 경우가 있습니다.",
          table: {
            headers: ["규칙", "변환", "예시"],
            rows: [
              ["-e로 끝나는 동사", "e를 없애고 -ing", "take → taking, make → making, write → writing"],
              ["-ie로 끝나는 동사", "ie를 y로 바꾸고 -ing", "tie → tying, die → dying, lie → lying"],
              ["단모음+단자음", "마지막 자음을 한 번 더 쓰고 -ing", "run → running, begin → beginning, forget → forgetting"]
            ]
          },
          audioKey: "recipe_prog_2"
        },
        {
          step: 3,
          title: "현재진행형의 부정문",
          titleEn: "Negative Sentences",
          content: "be동사 뒤에 <strong>not</strong>을 붙여 <strong>'~하고 있지 않다'</strong>, <strong>'~하는 중이 아니다'</strong>의 뜻으로 씁니다. be동사와 not은 줄여서 사용할 수 있습니다.",
          transform: [
            { before: "is not", after: "isn't" },
            { before: "are not", after: "aren't" }
          ],
          examples: [
            { en: "Ann <u>is not</u> having lunch.", ko: "Ann은 점심을 먹고 있지 않습니다.", highlight: "is not" },
            { en: "Ann <u>isn't</u> having lunch.", ko: "(축약형)", highlight: "isn't" },
            { en: "We <u>are not</u> taking pictures.", ko: "우리는 사진을 찍는 중이 아닙니다.", highlight: "are not" },
            { en: "We <u>aren't</u> taking pictures.", ko: "(축약형)", highlight: "aren't" }
          ],
          audioKey: "recipe_prog_3"
        },
        {
          step: 4,
          title: "주의해야 할 현재진행형",
          titleEn: "State Verbs: No -ing!",
          content: "동사가 <strong>'소유'</strong>나 <strong>'상태'</strong>를 나타내는 의미로 쓰일 때는 현재진행형으로 쓰지 않습니다. 이러한 동사에는 <strong>like, love, know, want, have</strong> 등이 있습니다. 단, have가 '먹다'의 의미로 사용되거나 have a good time처럼 '특정 경험'을 나타낼 때는 진행형으로 쓸 수 있습니다.",
          examples: [
            { en: "I <u>am knowing</u> her name. (X)", ko: "→ 상태동사는 진행형 불가!", highlight: "am knowing" },
            { en: "I <u>know</u> her name. (O)", ko: "저는 그녀의 이름을 알아요.", highlight: "know" }
          ],
          audioKey: "recipe_prog_4"
        }
      ],
      exercises: [
        // A-1: -ing형이 바르게 쓰인 것
        {
          id: 1,
          type: "multiple_choice",
          question: "다음 중 밑줄 친 동사의 -ing형이 바르게 쓰인 것은?",
          options: [
            "① It is <u>rainning</u> outside.",
            "② Dad is <u>writeing</u> a letter.",
            "③ Mia is <u>studing</u> math now.",
            "④ We're <u>swiming</u> in the pool.",
            "⑤ I'm <u>making</u> spaghetti for Mom."
          ],
          answer: 4,
          explanation: "① raining ② writing ③ studying ④ swimming이 올바른 형태입니다. ⑤ make → making (-e 탈락)이 바르게 쓰였습니다.",
          audioKey: "quiz_a_1"
        },
        // A-2: 우리말 영작
        {
          id: 2,
          type: "multiple_choice",
          question: "다음 우리말을 영어로 바르게 옮긴 것은?",
          context: "그들은 지금 축구를 하고 있지 않다.",
          options: [
            "① They not play soccer now.",
            "② They not playing soccer now.",
            "③ They do not playing soccer now.",
            "④ They are not playing soccer now.",
            "⑤ They not are playing soccer now."
          ],
          answer: 3,
          explanation: "현재진행형의 부정문은 「be동사 + not + 동사-ing」입니다. They are not playing soccer now.가 올바릅니다.",
          audioKey: "quiz_a_2"
        },
        // A-3: 대답에 맞는 질문
        {
          id: 3,
          type: "multiple_choice",
          question: "다음 대답이 나올 수 있는 질문으로 알맞은 것은?",
          context: "No, he isn't. He is cleaning the floor.",
          options: [
            "① Is he cleaning the floor?",
            "② Does she clean the floor?",
            "③ Is he washing the dishes?",
            "④ Is your brother cleaning his room?",
            "⑤ What is he doing in the kitchen?"
          ],
          answer: 2,
          explanation: "\"No, he isn't.\"으로 부정한 뒤 \"He is cleaning the floor.\"라고 했으므로, 바닥 청소가 아닌 다른 활동을 묻는 질문이어야 합니다. ③ \"설거지를 하고 있니?\"가 알맞습니다.",
          audioKey: "quiz_a_3"
        },
        // A-4: 보기에서 골라 형태 변환 (3소문항)
        {
          id: 4,
          type: "word_blocks",
          question: "빈칸에 알맞은 말을 <보기>에서 골라 어법상 올바른 형태로 바꿔 쓰시오.",
          context: "<보기>  jog    lie    take",
          subQuestions: [
            {
              prompt: "(1) He is _____ along the river.",
              sentence: "He is _____ along the river.",
              blocks: ["jogging", "joging", "jog", "joggs"],
              answer: ["jogging"],
              explanation: "jog → jogging (단모음+단자음 → 자음 중복 + -ing)"
            },
            {
              prompt: "(2) The cat is _____ on the chair.",
              sentence: "The cat is _____ on the chair.",
              blocks: ["lying", "lieing", "laying", "lie"],
              answer: ["lying"],
              explanation: "lie → lying (-ie를 y로 바꾸고 -ing)"
            },
            {
              prompt: "(3) People are _____ pictures of the flowers.",
              sentence: "People are _____ pictures of the flowers.",
              blocks: ["taking", "takeing", "takking", "take"],
              answer: ["taking"],
              explanation: "take → taking (-e 탈락 후 -ing)"
            }
          ],
          audioKey: "quiz_a_4"
        },
        // A-5: 공통 빈칸 (having)
        {
          id: 5,
          type: "word_blocks",
          question: "빈칸에 공통으로 들어갈 말을 쓰시오.",
          context: "· I am _____ a sandwich for lunch now.\n· Are they _____ a good time at the amusement park?",
          subQuestions: [
            {
              prompt: "공통으로 들어갈 말은?",
              sentence: "I am _____ a sandwich / Are they _____ a good time",
              blocks: ["having", "has", "have", "hasing"],
              answer: ["having"],
              explanation: "have가 '먹다' 또는 '경험하다'의 뜻일 때는 진행형으로 쓸 수 있습니다. having이 공통으로 들어갑니다."
            }
          ],
          audioKey: "quiz_a_5"
        },
        // A-6: 대화 완성 (Is, isn't)
        {
          id: 6,
          type: "word_blocks",
          question: "빈칸에 알맞은 말을 써서 대화를 완성하시오.",
          context: "A: _____ your sister listening to music now?\nB: No, she _____. She's reading a book.",
          subQuestions: [
            {
              prompt: "A: _____ your sister listening to music now?",
              sentence: "_____ your sister listening to music now?",
              blocks: ["Is", "Are", "Does", "Do"],
              answer: ["Is"],
              explanation: "your sister(3인칭 단수) → Is"
            },
            {
              prompt: "B: No, she _____. She's reading a book.",
              sentence: "No, she _____.",
              blocks: ["isn't", "aren't", "doesn't", "don't"],
              answer: ["isn't"],
              explanation: "Is ~?에 대한 부정 대답 → No, she isn't."
            }
          ],
          audioKey: "quiz_a_6"
        },
        // A-7: 순서 짝짓기
        {
          id: 7,
          type: "multiple_choice",
          question: "빈칸에 들어갈 말이 순서대로 바르게 짝지어진 것은?",
          context: "· We _____ moving the boxes now.\n· Are Mike and Kate _____ dinner in the kitchen?",
          options: [
            "① are – prepare",
            "② are – preparing",
            "③ is – prepares",
            "④ is – preparing",
            "⑤ is – prepare"
          ],
          answer: 1,
          explanation: "We(복수) → are, 현재진행형 의문문 「Are + 주어 + 동사-ing?」 → preparing",
          audioKey: "quiz_a_7"
        },
        // A-8: 어법상 올바른 것
        {
          id: 8,
          type: "multiple_choice",
          question: "밑줄 친 부분이 어법상 올바른 것은?",
          options: [
            "① Some birds <u>is flying</u> in the sky.",
            "② They <u>don't doing</u> their homework.",
            "③ <u>Are</u> Grandma baking a cake for us?",
            "④ My brother <u>are writing</u> a science report.",
            "⑤ The woman <u>is walking</u> slowly on the beach."
          ],
          answer: 4,
          explanation: "① birds(복수) → are flying ② don't → aren't ③ Grandma(단수) → Is ④ brother(단수) → is writing. ⑤ The woman is walking이 올바릅니다.",
          audioKey: "quiz_a_8"
        }
      ]
    },

    // ===== CHAPTER 2: 조동사 can, will =====
    {
      id: 2,
      name: "Potion of Possibility",
      nameKo: "가능성의 물약",
      topic: "조동사 can, will",
      potionColor: "#e06030", // warm orange
      recipe: [
        {
          step: 1,
          title: "can의 기본 개념",
          titleEn: "Can: Ability & Possibility",
          content: "<strong>can</strong>은 능력이나 가능성을 나타낼 때 사용합니다. <strong>「can + 동사원형」</strong>의 형태로 <strong>'~할 수 있다'</strong>, <strong>'~일 수 있다'</strong>라는 뜻입니다.",
          examples: [
            { en: "I <u>can speak</u> Japanese.", ko: "저는 일본어를 말할 수 있습니다.", highlight: "can speak" },
            { en: "They <u>can drive</u> a car.", ko: "그들은 자동차를 운전할 수 있습니다.", highlight: "can drive" }
          ],
          audioKey: "recipe_modal_1"
        },
        {
          step: 2,
          title: "can의 부정문과 의문문",
          titleEn: "Can: Negatives & Questions",
          content: "<strong>부정문</strong>: can 뒤에 not을 써서 <strong>「cannot[can't] + 동사원형」</strong>으로 씁니다. '~할 수 없다'라는 뜻입니다.\n<strong>의문문</strong>: 주어와 can의 순서를 바꿔 <strong>「Can + 주어 + 동사원형 ~?」</strong>으로 씁니다. can 의문문은 <em>요청이나 부탁</em>할 때 쓰기도 합니다.",
          transform: [
            { before: "cannot", after: "can't" }
          ],
          pattern: {
            question: "Can + 주어 + 동사원형 ~?",
            yesAnswer: "Yes, 주어 + can.",
            noAnswer: "No, 주어 + can't[cannot]."
          },
          examples: [
            { en: "I <u>cannot</u> play the piano. = I <u>can't</u> play the piano.", ko: "나는 피아노를 칠 수 없습니다.", highlight: "cannot" },
            { en: "A: <u>Can</u> you ride a bike?", ko: "당신은 자전거를 탈 수 있나요?", highlight: "Can" },
            { en: "B: Yes, I <u>can</u>. / No, I <u>can't</u>.", ko: "네, 탈 수 있어요. / 아니요, 탈 수 없어요.", highlight: "can" }
          ],
          audioKey: "recipe_modal_2"
        },
        {
          step: 3,
          title: "will의 기본 개념",
          titleEn: "Will: Future & Intention",
          content: "<strong>will</strong>은 앞으로 일어날 일이나 말하는 사람의 의지를 나타낼 때 사용합니다. <strong>「will + 동사원형」</strong>의 형태로 <strong>'~할 것이다'</strong>, <strong>'~하려고 하다'</strong>라는 뜻입니다. 주어가 대명사이면 will을 축약하여 <strong>「주어'll」</strong>로 쓸 수 있습니다.",
          examples: [
            { en: "I <u>will call</u> you soon.", ko: "저는 곧 당신에게 연락할 것입니다.", highlight: "will call" },
            { en: "I <u>will invite</u> you. = I<u>'ll</u> invite you.", ko: "저는 당신을 초대할 것입니다.", highlight: "will invite" }
          ],
          audioKey: "recipe_modal_3"
        },
        {
          step: 4,
          title: "will의 부정문과 의문문",
          titleEn: "Will: Negatives & Questions",
          content: "<strong>부정문</strong>: will 뒤에 not을 써서 <strong>「won't[will not] + 동사원형」</strong>으로 씁니다. '~하지 않을 것이다'라는 뜻입니다.\n<strong>의문문</strong>: 주어와 will의 순서를 바꿔 <strong>「Will + 주어 + 동사원형 ~?」</strong>으로 씁니다.",
          transform: [
            { before: "will not", after: "won't" }
          ],
          pattern: {
            question: "Will + 주어 + 동사원형 ~?",
            yesAnswer: "Yes, 주어 + will.",
            noAnswer: "No, 주어 + won't."
          },
          examples: [
            { en: "I <u>will not</u> give up. = I <u>won't</u> give up.", ko: "저는 포기하지 않을 것입니다.", highlight: "will not" },
            { en: "A: <u>Will</u> Minji go to a concert?", ko: "민지는 콘서트를 보러 갈까요?", highlight: "Will" },
            { en: "B: Yes, she <u>will</u>. / No, she <u>won't</u>.", ko: "네, 그럴 거예요. / 아니요, 그러지 않을 거예요.", highlight: "will" }
          ],
          audioKey: "recipe_modal_4"
        }
      ],
      exercises: [
        // B-1: 대화 빈칸
        {
          id: 1,
          type: "multiple_choice",
          question: "다음 대화의 빈칸에 들어갈 말로 알맞은 것은?",
          context: "A: _____\nB: Yes, I can. I play it every day.",
          options: [
            "① Do you like badminton?",
            "② Can you play badminton?",
            "③ Will you play badminton?",
            "④ Can I play badminton here?",
            "⑤ Where can I play badminton?"
          ],
          answer: 1,
          explanation: "\"Yes, I can.\"으로 대답했으므로 Can you ~?로 물어야 합니다. 매일 한다는 맥락에서 능력을 묻는 ②가 알맞습니다.",
          audioKey: "quiz_b_1"
        },
        // B-2: 알맞지 않은 것
        {
          id: 2,
          type: "multiple_choice",
          question: "다음 대화의 빈칸에 들어갈 말로 알맞지 <em>않은</em> 것은?",
          context: "A: Can I use your laptop?\nB: _____",
          options: [
            "① Yes, you can.",
            "② No, you can't.",
            "③ Sure, you can.",
            "④ Sorry, you can't.",
            "⑤ Of course, you can't."
          ],
          answer: 4,
          explanation: "\"Of course\"는 '물론'이라는 긍정의 의미인데 뒤에 \"you can't\"라는 부정이 오면 모순됩니다. ⑤는 알맞지 않습니다.",
          audioKey: "quiz_b_2"
        },
        // B-3: can 의미 다른 하나
        {
          id: 3,
          type: "multiple_choice",
          question: "다음 중 밑줄 친 <u>can</u>의 의미가 나머지와 <em>다른</em> 하나는?",
          options: [
            "① Jisu <u>can</u> swim well.",
            "② I <u>can</u> make spaghetti.",
            "③ <u>Can</u> you ride a bike?",
            "④ <u>Can</u> you do me a favor?",
            "⑤ Minsu <u>can</u> speak Chinese."
          ],
          answer: 3,
          explanation: "①②③⑤의 can은 '~할 수 있다'(능력)의 뜻이지만, ④의 Can은 '~해 줄 수 있니?'(요청/부탁)의 뜻입니다.",
          audioKey: "quiz_b_3"
        },
        // B-4: 알맞지 않은 것 (will + 시간)
        {
          id: 4,
          type: "multiple_choice",
          question: "다음 빈칸에 들어갈 말로 알맞지 <em>않은</em> 것은?",
          context: "I will go to the concert _____.",
          options: [
            "① tomorrow",
            "② yesterday",
            "③ next Sunday",
            "④ next week",
            "⑤ this weekend"
          ],
          answer: 1,
          explanation: "will은 미래를 나타내므로 과거 시간 부사 yesterday와 함께 쓸 수 없습니다.",
          audioKey: "quiz_b_4"
        },
        // B-5: 괄호에서 고르기 (4소문항)
        {
          id: 5,
          type: "word_blocks",
          question: "괄호 안에서 알맞은 것을 골라 문장을 완성하시오.",
          subQuestions: [
            {
              prompt: "(1) I ( _____ / am ) speak three different languages.",
              sentence: "I _____ speak three different languages.",
              blocks: ["can", "am", "will", "do"],
              answer: ["can"],
              explanation: "능력 표현 → can + 동사원형"
            },
            {
              prompt: "(2) Sarah ( _____ / not can ) answer the phone now.",
              sentence: "Sarah _____ answer the phone now.",
              blocks: ["cannot", "not can", "don't", "isn't"],
              answer: ["cannot"],
              explanation: "can의 부정 → cannot (not can은 틀린 형태)"
            },
            {
              prompt: "(3) He can ( _____ / climbs ) the tree in the garden.",
              sentence: "He can _____ the tree in the garden.",
              blocks: ["climb", "climbs", "climbing", "climbed"],
              answer: ["climb"],
              explanation: "can 뒤에는 동사원형 → climb"
            },
            {
              prompt: "(4) They will ( _____ / entering ) the singing contest.",
              sentence: "They will _____ the singing contest.",
              blocks: ["enter", "entering", "enters", "entered"],
              answer: ["enter"],
              explanation: "will 뒤에는 동사원형 → enter"
            }
          ],
          audioKey: "quiz_b_5"
        },
        // B-6: 보기에서 고르기 (2소문항)
        {
          id: 6,
          type: "word_blocks",
          question: "다음 <보기>에서 알맞은 말을 골라 문장을 완성하시오. (단, 중복해 사용할 수 없음)",
          context: "<보기>  can    can't    will    won't",
          subQuestions: [
            {
              prompt: "(1) Jiho _____ swim very well. He swims like a fish.",
              sentence: "Jiho _____ swim very well.",
              blocks: ["can", "can't", "will", "won't"],
              answer: ["can"],
              explanation: "물고기처럼 수영한다 → 능력이 있다 → can"
            },
            {
              prompt: "(2) Eunji has a piano concert tomorrow. She _____ play the piano there.",
              sentence: "She _____ play the piano there.",
              blocks: ["will", "won't", "can", "can't"],
              answer: ["will"],
              explanation: "내일 피아노 콘서트가 있다 → 미래에 할 일 → will"
            }
          ],
          audioKey: "quiz_b_6"
        },
        // B-7: 어법 교정
        {
          id: 7,
          type: "multiple_choice",
          question: "다음 문장을 어법에 맞게 고친 것은?",
          context: "She not will make a cake this weekend.",
          options: [
            "① She won't makes a cake this weekend.",
            "② She won't make a cake this weekend.",
            "③ She not will makes a cake this weekend.",
            "④ She will not makes a cake this weekend.",
            "⑤ She will not making a cake this weekend."
          ],
          answer: 1,
          explanation: "will의 부정문은 「will not[won't] + 동사원형」입니다. ② She won't make가 올바릅니다.",
          audioKey: "quiz_b_7"
        },
        // B-8: 어법상 어색한 것
        {
          id: 8,
          type: "multiple_choice",
          question: "다음 글의 밑줄 친 ①~⑤ 중 어법상 <em>어색한</em> 것은?",
          context: "In the Future",
          options: [
            "① Cars <u>will fly</u>.",
            "② People <u>won't cook</u>.",
            "③ People <u>will working</u> with robots.",
            "④ Animals <u>will talk</u> with people.",
            "⑤ People <u>won't drive</u> cars."
          ],
          answer: 2,
          explanation: "will 뒤에는 동사원형이 와야 합니다. ③ will working → will work로 고쳐야 합니다.",
          audioKey: "quiz_b_8"
        }
      ]
    }
  ]
};
