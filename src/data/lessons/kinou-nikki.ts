import type { LessonContent } from "@/lib/types";

// Sensei homework, 27 November 2026: "Remember the corrected sentences in red.
// I will test you if you can say them correctly."
//
// The sheet is two spoken diaries (Lorenzo's and Aidham's), each line followed
// by sensei's corrected version and her notes. The lesson drills the corrected
// versions English-first, because the test is saying them out loud.
//
// Lorenzo's sentences are the spine. Sensei's corrections are kept exactly as
// she wrote them, with kanji and furigana added. Two of his lines had no
// correction on the sheet: the hotel line is kept as he said it, and the
// Persona line (two を in a row) is supplied as ペルソナ3というゲームを買った
// and labelled as ours, not hers.
//
// Aidham's sentences are a second deck. His arc and exam lines use the words
// from sensei's own notes (編, 試験) where her red sentence still had English.
//
// The drill is built from what actually slipped in Lorenzo's diary:
//   1. 午前９時 → 朝の９時
//   2. 疲れたでした → 疲れていました
//   3. から opening the next sentence → reason + から + result
//   4. 夜の時 → 前日の夜
//   5. sentence-opening けど → だけど
//   6. お客様 → 取引先
//   7. 出ました → 出席しました
//   8. 後で for everything → Nounのあとで / そのあと
//   9. "I wanna try" → やってみたい
//  10. ペルソナ3をゲームを → ペルソナ3というゲームを

export const KINOU_NIKKI: LessonContent = {
  slug: "kinou-nikki",
  title: "Homework: yesterday's diary, corrected (朝の, 前日の夜, そのあと)",
  titleJa: "昨日の日記",
  section: "B",
  jlptLevel: "N4",
  estimatedMin: 20,
  steps: [
    {
      type: "hook",
      whyItMatters:
        "This week sensei corrected your spoken diary and will test whether you can SAY the corrected lines.\n\nExample: 前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。 The baby was hard work the night before, so I was really tired.\n\nSo this lesson is English first, out loud, every card.\n\nThe plan:\n1. Three short rules that cover every correction\n2. Your ten lines, English first\n3. A drill built from your own slips\n4. Aidham's lines (same test, and good thesis and manga words)\n5. Read-back and the cheatsheet",
    },
    {
      type: "concept",
      explanation:
        "Time words. Three fixes from your diary.\n\n1. In speech, a clock time takes 朝(あさ)の, not 午前(ごぜん). 午前 is for timetables and forms.\n✓朝(あさ)の９時(じ) ✗午前(ごぜん)９時(じ)\n\n2. The night before the day you are describing is 前日(ぜんじつ)の夜(よる). A time word never needs 時(とき) after it.\n✓前日(ぜんじつ)の夜(よる) ✗夜(よる)の時(とき)\n\n3. Three different afters:\n1. あとで = later (on its own)\n2. Noun + のあとで = after that event\n3. そのあと = after that, afterwards\n\nExample: クラスのあとで、妻(つま)とご飯(はん)を食(た)べました。 After the class, I ate with my wife.\n\nExample: そのあと、新(あたら)しいゲームを買(か)った。 After that, I bought a new game.",
      formulaJa: "朝(あさ)の + time ・ [noun] + のあとで ・ そのあと、[next thing]",
    },
    {
      type: "concept",
      explanation:
        "Being tired, and saying why.\n\n1. た is already past, so it can never take でした. Was tired is a state: 疲(つか)れている, put into the past.\n✓疲(つか)れていました ✗疲(つか)れたでした\n\n2. から sits at the END of the reason, and the reason comes first. It does not open the next sentence the way English because does.\n\nExample: 赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。 The baby was hard work, so I was really tired.\n\n3. けど glues onto the end of a clause. To OPEN a new sentence with but or however, use だけど.\n✓だけど、それから… ✗けど、それから…\n\nExample: やってみたいけど、めっちゃ忙(いそが)しいです。 I want to try it, but I'm really busy.",
      formulaJa: "[reason: plain form] + から、[result] ・ だけど、[new sentence]",
    },
    {
      type: "concept",
      explanation:
        "The right word for the job.\n\n1. 取引先(とりひきさき): a business client, a company you deal with. お客様(きゃくさま) is a customer or guest in a shop or hotel.\n2. 出席(しゅっせき)する: to attend a class or meeting. 出(で)る is understood but vague.\n3. Te-form + みたい: want to try doing it, for something you have not done before. やる → やって → やってみたい.\n4. A というB: a B called A. It is how you name something the listener may not know.\n\nExample: ペルソナ3というゲームを買(か)った。 I bought a game called Persona 3.\n\nFrom Aidham's half of the sheet:\n1. Te-form + くれる: someone did it FOR ME, and I appreciate it. 貸(か)してくれた = kindly lent me.\n2. Noun + で joins two noun sentences: A is B, and it is C.\n3. [group]のうちの一人(ひとり): one of them.",
      formulaJa: "[te-form] + みたい ・ [name] + という + [noun] ・ [te-form] + くれる",
    },
    {
      type: "flashcards",
      title: "Your diary: say it in Japanese",
      subtitle: "English → Japanese (out loud, this is the test)",
      items: [
        {
          front: "Yesterday I woke up at 9 in the morning.",
          back: "昨日(きのう)朝(あさ)の９時(じ)に起(お)きました。",
          romaji: "Kinō asa no kuji ni okimashita.",
          note: "YOUR FIX: 朝の, not 午前. 午前 is not wrong, it is written and official. And ９時 is くじ, never きゅうじ.",
        },
        {
          front: "The baby was hard work the night before, so I was really tired.",
          back: "前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。",
          romaji: "Zenjitsu no yoru, akachan ga taihen datta kara, meccha tsukarete imashita.",
          note: "YOUR FIX, three in one: 前日の夜 for the night before; the reason first with から on its end; 疲れていました, never 疲れたでした.",
        },
        {
          front: "However, after that, I worked a lot.",
          back: "だけど、それから、めっちゃ働(はたら)いていました。",
          romaji: "Dakedo, sorekara, meccha hataraite imashita.",
          note: "YOUR FIX: だけど to open the sentence. Bare けど only hangs off the end of a clause.",
        },
        {
          front: "Um, I got a new client.",
          back: "えっと、新(あたら)しい取引先(とりひきさき)ができました。",
          romaji: "Etto, atarashii torihikisaki ga dekimashita.",
          note: "YOUR FIX: 取引先, a business client. お客様 is a shop or hotel customer. 取引(とりひき)する = to do business with.",
        },
        {
          front: "That hotel is the King of England's hotel. It's a really expensive hotel.",
          back: "そのホテルはイギリスの王(おう)のホテルです。めっちゃ高(たか)いホテルです。",
          romaji: "Sono hoteru wa Igirisu no ō no hoteru desu. Meccha takai hoteru desu.",
          note: "No correction on the sheet, so this is as you said it. For a reigning king, 国王(こくおう) is the more exact word.",
        },
        {
          front: "Later, I attended the Acton temple's class online.",
          back: "あとで、オンラインでアクトンのお寺(てら)のクラスに出席(しゅっせき)しました。",
          romaji: "Ato de, onrain de Akuton no otera no kurasu ni shusseki shimashita.",
          note: "YOUR FIX: 出席しました, attended. The class takes に: クラスに出席する.",
        },
        {
          front: "After the class, I ate with my wife.",
          back: "クラスのあとで、妻(つま)とご飯(はん)を食(た)べました。",
          romaji: "Kurasu no ato de, tsuma to gohan o tabemashita.",
          note: "YOUR FIX: after an event is Noun + のあとで. A bare あとで only means later, with nothing to be after.",
        },
        {
          front: "After that, I bought a new game.",
          back: "そのあと、新(あたら)しいゲームを買(か)った。",
          romaji: "Sono ato, atarashii gēmu o katta.",
          note: "YOUR FIX: そのあと, afterwards. It points back at the thing you just said.",
        },
        {
          front: "I bought a game called Persona 3.",
          back: "ペルソナ3というゲームを買(か)った。",
          romaji: "Perusona surī to iu gēmu o katta.",
          note: "Not corrected on the sheet, so this fix is ours, not sensei's. You said ペルソナ3をゲームを, and one verb cannot take two を. Either this, or simply ペルソナ3を買った.",
        },
        {
          front: "I want to try playing it, but I'm really busy.",
          back: "やってみたいけど、めっちゃ忙(いそが)しいです。",
          romaji: "Yatte mitai kedo, meccha isogashii desu.",
          note: "YOUR FIX: te-form + みたい for something you have never done. わたしは dropped: it is obvious who is busy. Here けど is correct, because it ends a clause.",
        },
      ],
    },
    {
      type: "drill",
      items: [
        {
          type: "multipleChoice",
          sentence: "めっちゃ＿＿。",
          en: "I was really tired.",
          options: ["疲(つか)れたでした", "疲(つか)れていました", "疲(つか)れるでした"],
          correctIndex: 1,
          explanation:
            "From your diary: 疲れたでした. た is already past, so でした has nothing to do. Tired is a state: 疲れている now, 疲れていました then.",
        },
        {
          type: "cloze",
          sentence: "前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だった{{}}、めっちゃ疲(つか)れていました。",
          answer: "から",
          en: "The baby was hard work the night before, so I was really tired.",
          acceptableAnswers: ["から", "ので"],
          hint: "From your diary: you opened the next sentence with it. It belongs on the END of the reason.",
        },
        {
          type: "multipleChoice",
          sentence: "昨日(きのう)＿＿９時(じ)に起(お)きました。",
          en: "Yesterday I woke up at 9 in the morning.",
          options: ["午前(ごぜん)", "朝(あさ)の", "朝(あさ)に"],
          correctIndex: 1,
          explanation:
            "From your diary: 午前９時. Correct on a timetable, stiff in conversation. Sensei's rule: say 朝の before the time.",
        },
        {
          type: "multipleChoice",
          sentence: "＿＿、赤(あか)ちゃんが大変(たいへん)だった。",
          en: "The night before, the baby was hard work.",
          options: ["夜(よる)の時(とき)", "前日(ぜんじつ)の夜(よる)", "あとの夜(よる)"],
          correctIndex: 1,
          explanation:
            "From your diary: 夜の時. A time word does not take 時. You were already talking about yesterday, so the night before it is 前日の夜.",
        },
        {
          type: "multipleChoice",
          sentence: "＿＿、それから、めっちゃ働(はたら)いていました。",
          en: "However, after that, I worked a lot.",
          options: ["けど", "だけど", "から"],
          correctIndex: 1,
          explanation:
            "From your diary: けど at the start. けど needs a clause in front of it. A new sentence opens with だけど (or でも).",
        },
        {
          type: "multipleChoice",
          sentence: "新(あたら)しい＿＿ができました。",
          en: "I got a new client (for the business).",
          options: ["お客様(きゃくさま)", "取引先(とりひきさき)", "店員(てんいん)"],
          correctIndex: 1,
          explanation:
            "From your diary: お客様. That is a customer or guest. A company you do business with is a 取引先. 店員 is a shop assistant.",
        },
        {
          type: "cloze",
          sentence: "オンラインでお寺(てら)のクラスに{{}}しました。",
          answer: "出席",
          en: "I attended the temple's class online.",
          acceptableAnswers: ["出席", "しゅっせき"],
          hint: "From your diary: 出ました. The する-verb for attending a class or meeting. しゅ…",
        },
        {
          type: "multipleChoice",
          sentence: "クラス＿＿、妻(つま)とご飯(はん)を食(た)べました。",
          en: "After the class, I ate with my wife.",
          options: ["あとで", "のあとで", "そのあと"],
          correctIndex: 1,
          explanation:
            "After a noun, の links it: クラスのあとで. Bare あとで is later. そのあと stands alone at the start of a sentence.",
        },
        {
          type: "multipleChoice",
          sentence: "＿＿、新(あたら)しいゲームを買(か)った。",
          en: "After that, I bought a new game.",
          options: ["のあとで", "そのあと", "あとに"],
          correctIndex: 1,
          explanation:
            "From your diary: あとで again. Afterwards, pointing back at what you just said, is そのあと.",
        },
        {
          type: "cloze",
          sentence: "やって{{}}けど、めっちゃ忙(いそが)しいです。",
          answer: "みたい",
          en: "I want to try playing it, but I'm really busy.",
          acceptableAnswers: ["みたい", "見たい"],
          hint: "From your diary: you said this part in English. Te-form + ? = want to try it for the first time.",
        },
        {
          type: "multipleChoice",
          sentence: "ペルソナ3＿＿ゲームを買(か)った。",
          en: "I bought a game called Persona 3.",
          options: ["を", "という", "は"],
          correctIndex: 1,
          explanation:
            "From your diary: ペルソナ3をゲームを. Two を on one verb does not work. A というB = a B called A.",
        },
        {
          type: "multipleChoice",
          sentence: "９時(じ)",
          en: "Nine o'clock: how is it read?",
          options: ["きゅうじ", "くじ", "ここのじ"],
          correctIndex: 1,
          explanation:
            "The clock has three odd ones: ４時(じ) is よじ, ７時(じ) is しちじ, ９時(じ) is くじ.",
        },
        {
          type: "multipleChoice",
          sentence: "そのメンバーの内(うち)の一人(ひとり)は僕(ぼく)に漫画(まんが)を＿＿。",
          en: "One of those members (kindly) lent me a manga.",
          options: ["貸(か)してくれた", "貸(か)してあげた", "借(か)りてくれた"],
          correctIndex: 0,
          explanation:
            "From Aidham's half. くれる = someone does it for ME. あげる goes the other way, me doing it for someone. 借りる is borrow, not lend.",
        },
        {
          type: "cloze",
          sentence: "漫画(まんが)はSpawnの漫画(まんが){{}}、Western super heroの漫画(まんが)だった。",
          answer: "で",
          en: "The manga was a Spawn manga, and it was a Western superhero manga.",
          hint: "From Aidham's half. The te-form of だ: it joins two noun sentences with and.",
        },
      ],
    },
    {
      type: "flashcards",
      title: "Aidham's diary: say it in Japanese",
      subtitle: "English → Japanese (the other half of the sheet)",
      items: [
        {
          front: "Recently I finished my thesis.",
          back: "最近(さいきん)僕(ぼく)は論文(ろんぶん)を終(お)えた。",
          romaji: "Saikin boku wa ronbun o oeta.",
          note: "論文 = thesis, paper. 終える is the transitive one: I finish it. 終わる is it finishes.",
        },
        {
          front: "I sent the teachers the final draft, and I sent the introduction too.",
          back: "先生(せんせい)たちに最終(さいしゅう)草案(そうあん)を送(おく)って、導入(どうにゅう)も送(おく)りました。",
          romaji: "Sensei-tachi ni saishū sōan o okutte, dōnyū mo okurimashita.",
          note: "最終 = final, 草案 = draft, 導入 = introduction. The people you send to take に.",
        },
        {
          front: "Yesterday I met my thesis committee members, and one of them lent me a manga.",
          back: "昨日(きのう)僕(ぼく)と僕(ぼく)の論文(ろんぶん)委員会(いいんかい)のメンバーと会(あ)って、そのメンバーの内(うち)の一人(ひとり)は僕(ぼく)に漫画(まんが)を貸(か)してくれた。",
          romaji: "Kinō boku to boku no ronbun iinkai no menbā to atte, sono menbā no uchi no hitori wa boku ni manga o kashite kureta.",
          note: "Sensei's line as written. 委員会 = committee. [group]のうちの一人 = one of them. 貸してくれた = lent it to me, and I am grateful.",
        },
        {
          front: "The manga was a Spawn manga, a Western superhero manga.",
          back: "漫画(まんが)はSpawnの漫画(まんが)で、Western super heroの漫画(まんが)だった。",
          romaji: "Manga wa Spawn no manga de, Western super hero no manga datta.",
          note: "で is the and for nouns: A is B, and (it is) C.",
        },
        {
          front: "My top priority is Naruto, and recently I read Sasuke versus Gaara.",
          back: "僕(ぼく)の一番(いちばん)の優先順位(ゆうせんじゅんい)はNarutoで、最近(さいきん)Sasuke対(たい)我愛羅(があら)を読(よ)んだ。",
          romaji: "Boku no ichiban no yūsen jun'i wa Naruto de, saikin Sasuke tai Gaara o yonda.",
          note: "優先順位 is priority (literally priority order); 一番の makes it the top one. 対(たい) = versus.",
        },
        {
          front: "I'm enjoying it a bit, but for that arc I like the anime's Chunin exam more than the manga's.",
          back: "僕(ぼく)はちょっと楽(たの)しんでいるけど、その編(へん)は漫画(まんが)の中忍(ちゅうにん)試験(しけん)よりアニメの中忍(ちゅうにん)試験(しけん)のほうが好(す)きです。",
          romaji: "Boku wa chotto tanoshinde iru kedo, sono hen wa manga no chūnin shiken yori anime no chūnin shiken no hō ga suki desu.",
          note: "Uses 編 (arc) and 試験 (exam) from sensei's notes. 楽しむ = to enjoy. 楽しみ is the noun: 楽しみにする = to look forward to. A より B のほうが好き = I like B more than A.",
        },
        {
          front: "The way the adaptation does it is way better.",
          back: "表現方法(ひょうげんほうほう)がめっちゃいい。",
          romaji: "Hyōgen hōhō ga meccha ii.",
          note: "表現方法 = the way of expressing it. 表現 = expression, 方法 = method.",
        },
        {
          front: "The voice actors are the most important thing.",
          back: "声優(せいゆう)が一番(いちばん)大切(たいせつ)です。",
          romaji: "Seiyū ga ichiban taisetsu desu.",
          note: "声優 = voice actor. 一番 + adjective = the most.",
        },
      ],
    },
    {
      type: "flashcards",
      title: "Read it back",
      subtitle: "Japanese → English (your ten lines)",
      items: [
        {
          front: "昨日(きのう)朝(あさ)の９時(じ)に起(お)きました。",
          back: "Yesterday I woke up at 9 in the morning.",
          romaji: "Kinō asa no kuji ni okimashita.",
        },
        {
          front: "前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。",
          back: "The baby was hard work the night before, so I was really tired.",
          romaji: "Zenjitsu no yoru, akachan ga taihen datta kara, meccha tsukarete imashita.",
        },
        {
          front: "だけど、それから、めっちゃ働(はたら)いていました。",
          back: "However, after that, I worked a lot.",
          romaji: "Dakedo, sorekara, meccha hataraite imashita.",
        },
        {
          front: "えっと、新(あたら)しい取引先(とりひきさき)ができました。",
          back: "Um, I got a new client.",
          romaji: "Etto, atarashii torihikisaki ga dekimashita.",
        },
        {
          front: "そのホテルはイギリスの王(おう)のホテルです。めっちゃ高(たか)いホテルです。",
          back: "That hotel is the King of England's hotel. It's a really expensive hotel.",
          romaji: "Sono hoteru wa Igirisu no ō no hoteru desu. Meccha takai hoteru desu.",
        },
        {
          front: "あとで、オンラインでアクトンのお寺(てら)のクラスに出席(しゅっせき)しました。",
          back: "Later, I attended the Acton temple's class online.",
          romaji: "Ato de, onrain de Akuton no otera no kurasu ni shusseki shimashita.",
        },
        {
          front: "クラスのあとで、妻(つま)とご飯(はん)を食(た)べました。",
          back: "After the class, I ate with my wife.",
          romaji: "Kurasu no ato de, tsuma to gohan o tabemashita.",
        },
        {
          front: "そのあと、新(あたら)しいゲームを買(か)った。",
          back: "After that, I bought a new game.",
          romaji: "Sono ato, atarashii gēmu o katta.",
        },
        {
          front: "ペルソナ3というゲームを買(か)った。",
          back: "I bought a game called Persona 3.",
          romaji: "Perusona surī to iu gēmu o katta.",
        },
        {
          front: "やってみたいけど、めっちゃ忙(いそが)しいです。",
          back: "I want to try playing it, but I'm really busy.",
          romaji: "Yatte mitai kedo, meccha isogashii desu.",
        },
      ],
    },
    {
      type: "cheatsheet",
      summary:
        "HOMEWORK CHEATSHEET (27 November). The corrected diary. Clock times in speech take 朝の, not 午前. The night before = 前日の夜. Three afters: あとで (later), Noun + のあとで (after the event), そのあと (after that). Was tired = 疲れていました, never 疲れたでした. Reason + から comes first, then the result. A new sentence opens with だけど, not けど. 取引先 = business client, 出席する = attend, te-form + みたい = want to try, A というB = a B called A. From Aidham: te-form + くれる (did it for me), Noun + で (and), [group]のうちの一人 (one of).",
      rules: [
        {
          title: "Clock times in speech: 朝の",
          formula: [{ text: "朝(あさ)の", key: true }, { text: "９時(じ)" }, { text: "に" }, { text: "起(お)きました" }],
          note: "９時 is read くじ.",
          right: [
            {
              ja: "昨日(きのう)朝(あさ)の９時(じ)に起(お)きました。",
              en: "Yesterday I woke up at 9 in the morning.",
              romaji: "Kinō asa no kuji ni okimashita.",
            },
          ],
        },
        {
          title: "Was tired: 疲れていました",
          formula: [{ text: "疲(つか)れて" }, { text: "いました", key: true }],
          note: "Tired is a state, so it is ている, then put into the past.",
          right: [
            { ja: "めっちゃ疲(つか)れていました。", en: "I was really tired.", romaji: "Meccha tsukarete imashita." },
          ],
        },
        {
          title: "Because: reason first, から on its end",
          formula: [{ text: "reason (plain)" }, { text: "から", key: true }, { text: "result" }],
          note: "The opposite order to English because.",
          right: [
            {
              ja: "赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。",
              en: "The baby was hard work, so I was really tired.",
              romaji: "Akachan ga taihen datta kara, meccha tsukarete imashita.",
            },
          ],
        },
        {
          title: "Three afters",
          note: "Pick by what comes in front of it.",
          right: [
            {
              ja: "あとで、クラスに出席(しゅっせき)しました。",
              en: "Later: nothing in front",
              romaji: "Ato de, kurasu ni shusseki shimashita.",
            },
            {
              ja: "クラスのあとで、ご飯(はん)を食(た)べました。",
              en: "After the class: noun + の in front",
              romaji: "Kurasu no ato de, gohan o tabemashita.",
            },
            {
              ja: "そのあと、ゲームを買(か)った。",
              en: "After that: points back at the last sentence",
              romaji: "Sono ato, gēmu o katta.",
            },
          ],
        },
        {
          title: "However, at the start: だけど",
          formula: [{ text: "だけど、", key: true }, { text: "new sentence" }],
          note: "だけど opens a sentence. けど ends a clause.",
          right: [
            {
              ja: "だけど、それから、めっちゃ働(はたら)いていました。",
              en: "However, after that, I worked a lot.",
              romaji: "Dakedo, sorekara, meccha hataraite imashita.",
            },
            {
              ja: "やってみたいけど、忙(いそが)しいです。",
              en: "Mid-sentence: けど",
              romaji: "Yatte mitai kedo, isogashii desu.",
            },
          ],
        },
        {
          title: "Want to try it: てみたい",
          formula: [{ text: "te-form" }, { text: "みたい", key: true }],
          note: "For something you have not done before.",
          right: [
            {
              ja: "やってみたいけど、めっちゃ忙(いそが)しいです。",
              en: "I want to try playing it, but I'm really busy.",
              romaji: "Yatte mitai kedo, meccha isogashii desu.",
            },
          ],
        },
        {
          title: "Did it for me: てくれる",
          formula: [{ text: "person は" }, { text: "僕(ぼく)に" }, { text: "te-form" }, { text: "くれた", key: true }],
          note: "Someone's action that you appreciate.",
          right: [
            {
              ja: "僕(ぼく)に漫画(まんが)を貸(か)してくれた。",
              en: "He kindly lent me a manga.",
              romaji: "Boku ni manga o kashite kureta.",
            },
          ],
        },
      ],
      fixesTitle: "The correct forms to remember",
      fixes: [
        { right: "朝(あさ)の９時(じ)", romaji: "asa no kuji", why: "9 in the morning, in speech." },
        { right: "疲(つか)れていました", romaji: "tsukarete imashita", why: "I was tired." },
        { right: "赤(あか)ちゃんが大変(たいへん)だったから、…", romaji: "akachan ga taihen datta kara, ...", why: "Reason first, から on its end." },
        { right: "前日(ぜんじつ)の夜(よる)", romaji: "zenjitsu no yoru", why: "The night before." },
        { right: "だけど、それから", romaji: "dakedo, sorekara", why: "However, after that." },
        { right: "新(あたら)しい取引先(とりひきさき)", romaji: "atarashii torihikisaki", why: "A new (business) client." },
        { right: "クラスに出席(しゅっせき)しました", romaji: "kurasu ni shusseki shimashita", why: "I attended the class." },
        { right: "クラスのあとで、妻(つま)と…", romaji: "kurasu no ato de, tsuma to ...", why: "After the class, with my wife." },
        { right: "そのあと、ゲームを買(か)った", romaji: "sono ato, gēmu o katta", why: "After that, I bought a game." },
        { right: "ペルソナ3というゲームを買(か)った", romaji: "Perusona surī to iu gēmu o katta", why: "I bought a game called Persona 3." },
      ],
      anchorTitle: "The sentences sensei will test",
      anchorSentences: [
        "昨日(きのう)朝(あさ)の９時(じ)に起(お)きました。",
        "前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。",
        "だけど、それから、めっちゃ働(はたら)いていました。",
        "えっと、新(あたら)しい取引先(とりひきさき)ができました。",
        "あとで、オンラインでアクトンのお寺(てら)のクラスに出席(しゅっせき)しました。",
        "クラスのあとで、妻(つま)とご飯(はん)を食(た)べました。",
        "そのあと、新(あたら)しいゲームを買(か)った。",
        "やってみたいけど、めっちゃ忙(いそが)しいです。",
      ],
      conjugationTable: [
        ["Japanese", "English", "Romaji"],
        ["Your diary", "", ""],
        ["昨日(きのう)朝(あさ)の９時(じ)に起(お)きました。", "Yesterday I woke up at 9 in the morning.", "Kinō asa no kuji ni okimashita."],
        [
          "前日(ぜんじつ)の夜(よる)、赤(あか)ちゃんが大変(たいへん)だったから、めっちゃ疲(つか)れていました。",
          "The baby was hard work the night before, so I was really tired.",
          "Zenjitsu no yoru, akachan ga taihen datta kara, meccha tsukarete imashita.",
        ],
        ["だけど、それから、めっちゃ働(はたら)いていました。", "However, after that, I worked a lot.", "Dakedo, sorekara, meccha hataraite imashita."],
        ["えっと、新(あたら)しい取引先(とりひきさき)ができました。", "Um, I got a new client.", "Etto, atarashii torihikisaki ga dekimashita."],
        [
          "そのホテルはイギリスの王(おう)のホテルです。めっちゃ高(たか)いホテルです。",
          "That hotel is the King of England's hotel. It's a really expensive hotel.",
          "Sono hoteru wa Igirisu no ō no hoteru desu. Meccha takai hoteru desu.",
        ],
        [
          "あとで、オンラインでアクトンのお寺(てら)のクラスに出席(しゅっせき)しました。",
          "Later, I attended the Acton temple's class online.",
          "Ato de, onrain de Akuton no otera no kurasu ni shusseki shimashita.",
        ],
        ["クラスのあとで、妻(つま)とご飯(はん)を食(た)べました。", "After the class, I ate with my wife.", "Kurasu no ato de, tsuma to gohan o tabemashita."],
        ["そのあと、新(あたら)しいゲームを買(か)った。", "After that, I bought a new game.", "Sono ato, atarashii gēmu o katta."],
        ["ペルソナ3というゲームを買(か)った。", "I bought a game called Persona 3.", "Perusona surī to iu gēmu o katta."],
        ["やってみたいけど、めっちゃ忙(いそが)しいです。", "I want to try playing it, but I'm really busy.", "Yatte mitai kedo, meccha isogashii desu."],
        ["Aidham's diary", "", ""],
        ["最近(さいきん)僕(ぼく)は論文(ろんぶん)を終(お)えた。", "Recently I finished my thesis.", "Saikin boku wa ronbun o oeta."],
        [
          "先生(せんせい)たちに最終(さいしゅう)草案(そうあん)を送(おく)って、導入(どうにゅう)も送(おく)りました。",
          "I sent the teachers the final draft, and the introduction too.",
          "Sensei-tachi ni saishū sōan o okutte, dōnyū mo okurimashita.",
        ],
        [
          "そのメンバーの内(うち)の一人(ひとり)は僕(ぼく)に漫画(まんが)を貸(か)してくれた。",
          "One of those members lent me a manga.",
          "Sono menbā no uchi no hitori wa boku ni manga o kashite kureta.",
        ],
        [
          "漫画(まんが)はSpawnの漫画(まんが)で、Western super heroの漫画(まんが)だった。",
          "The manga was a Spawn manga, a Western superhero manga.",
          "Manga wa Spawn no manga de, Western super hero no manga datta.",
        ],
        [
          "僕(ぼく)の一番(いちばん)の優先順位(ゆうせんじゅんい)はNarutoで、最近(さいきん)Sasuke対(たい)我愛羅(があら)を読(よ)んだ。",
          "My top priority is Naruto, and recently I read Sasuke versus Gaara.",
          "Boku no ichiban no yūsen jun'i wa Naruto de, saikin Sasuke tai Gaara o yonda.",
        ],
        [
          "その編(へん)は漫画(まんが)の中忍(ちゅうにん)試験(しけん)よりアニメの中忍(ちゅうにん)試験(しけん)のほうが好(す)きです。",
          "For that arc, I like the anime's Chunin exam more than the manga's.",
          "Sono hen wa manga no chūnin shiken yori anime no chūnin shiken no hō ga suki desu.",
        ],
        ["表現方法(ひょうげんほうほう)がめっちゃいい。", "The way the adaptation does it is way better.", "Hyōgen hōhō ga meccha ii."],
        ["声優(せいゆう)が一番(いちばん)大切(たいせつ)です。", "The voice actors are the most important thing.", "Seiyū ga ichiban taisetsu desu."],
        ["Words from sensei's notes", "", ""],
        ["前日(ぜんじつ)の夜(よる)", "the night before", "zenjitsu no yoru"],
        ["疲(つか)れている", "to be tired", "tsukarete iru"],
        ["だけど", "however (opens a sentence)", "dakedo"],
        ["取引先(とりひきさき)", "client (business)", "torihikisaki"],
        ["取引(とりひき)する", "to deal with, to do business", "torihiki suru"],
        ["出席(しゅっせき)する", "to attend", "shusseki suru"],
        ["そのあと", "afterwards, after that", "sono ato"],
        ["論文(ろんぶん)", "thesis", "ronbun"],
        ["草案(そうあん)", "draft", "sōan"],
        ["導入(どうにゅう)", "introduction", "dōnyū"],
        ["委員会(いいんかい)", "committee", "iinkai"],
        ["優先順位(ゆうせんじゅんい)", "priority", "yūsen jun'i"],
        ["編(へん)", "arc (of a story)", "hen"],
        ["試験(しけん)", "exam", "shiken"],
        ["楽(たの)しむ", "to enjoy", "tanoshimu"],
        ["楽(たの)しみにする", "to look forward to", "tanoshimi ni suru"],
        ["表現方法(ひょうげんほうほう)", "the way of expressing it", "hyōgen hōhō"],
        ["声優(せいゆう)", "voice actor", "seiyū"],
      ],
    },
    {
      type: "wrap",
      srsItems: [
        { front: "9 in the morning (spoken)", back: "朝(あさ)の９時(じ). Not 午前 in conversation. ９時 = くじ.", type: "grammar" },
        { front: "I was tired", back: "疲(つか)れていました. Never 疲れたでした: た cannot take でした.", type: "grammar" },
        { front: "[reason] + から、[result]", back: "Reason first, から on its end: 赤ちゃんが大変だったから、疲れていました。", type: "grammar" },
        { front: "The night before", back: "前日(ぜんじつ)の夜(よる). No 時 after a time word.", type: "vocab" },
        { front: "However, ... (opening a sentence)", back: "だけど、… Bare けど only ends a clause.", type: "grammar" },
        { front: "あとで / Nounのあとで / そのあと", back: "Later / after the event / after that.", type: "grammar" },
        { front: "[te-form] + みたい", back: "Want to try doing it (first time): やってみたい.", type: "grammar" },
        { front: "A というB", back: "A B called A: ペルソナ3というゲーム.", type: "grammar" },
        { front: "[te-form] + くれる", back: "Someone does it for me, and I appreciate it: 貸(か)してくれた.", type: "grammar" },
        { front: "[group]のうちの一人(ひとり)", back: "One of them. For things: のうちの一(ひと)つ.", type: "grammar" },
        { front: "取引先(とりひきさき)", back: "Client, business partner. お客様 is a shop or hotel customer.", type: "vocab" },
        { front: "出席(しゅっせき)する", back: "To attend (a class, a meeting).", type: "vocab" },
        { front: "論文(ろんぶん)", back: "Thesis, academic paper.", type: "vocab" },
        { front: "草案(そうあん)", back: "Draft. 最終(さいしゅう)草案 = final draft.", type: "vocab" },
        { front: "導入(どうにゅう)", back: "Introduction.", type: "vocab" },
        { front: "委員会(いいんかい)", back: "Committee.", type: "vocab" },
        { front: "優先順位(ゆうせんじゅんい)", back: "Priority. 一番の優先順位 = top priority.", type: "vocab" },
        { front: "楽(たの)しむ vs 楽(たの)しみ", back: "楽しむ = to enjoy. 楽しみにする = to look forward to.", type: "vocab" },
        { front: "表現方法(ひょうげんほうほう)", back: "The way of expressing something.", type: "vocab" },
        { front: "声優(せいゆう)", back: "Voice actor.", type: "vocab" },
      ],
    },
  ],
};
