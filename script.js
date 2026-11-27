
// 生き物クイズの問題データ
const questions = [
  {
    question: "カモシカは何科でしょう?",
    answers: ["キリン科", "ウシ科", "イノシシ科", "シカ科"],
    correct: 1,
    explanation: "カモシカは名前にシカとつきますがウシ科です!",
    image: "images/カモシカ フリー画像.jpg"
  },
  {
    question: "ギネスに認定されている最高齢のカメは何歳でしょう?",
    answers: ["194歳", "198歳", "188歳", "202歳"],
    correct: 0,
    explanation: "2026年現在で公式に記録されている最高齢のカメは、英領セントヘレナ島で暮らすアルダブラゾウガメのジョナサンで、推定194歳（1832年生まれと推定）です!",
    image: "images/アルダブラゾウガメ フリー画像.jpg"
  },
  {
    question: "次の内、カモノハシについての知識の中で間違っているのは?",
    answers: ["哺乳類ではない", "卵を産む", "毒を持つ", "大きな水かきがある"],
    correct: 0,
    explanation: "カモノハシは卵を産みますが哺乳類です!",
    image: "images/カモノハシ フリー画像.jpg"
  },
  {
    question: "タコの心臓はいくつあるでしょう?",
    answers: ["1つ", "2つ", "3つ", "4つ"],
    correct: 2,
    explanation: "タコには3つの心臓があります!",
    image: "images/タコ フリー画像.jpg"
  },
  {
    question: "キリンの首の骨はいくつあるでしょう?",
    answers: ["4個", "9個", "7個", "12個"],
    correct: 2,
    explanation: "キリンの首の骨の数は7個で人間と同じです!",
    image: "images/キリン フリー画像.avif"
  },
  {
    question: "オニヤンマの飛行速度は約何kmでしょう?",
    answers: ["40km", "70km", "90km", "50km"],
    correct: 1,
    explanation: "オニヤンマの飛行速度は約70kmで、スズメバチの時速約20～40kmより速く、追いついて捕食できます!",
    image: "images/オニヤンマ フリー画像.webp"
  },
  {
    question: "フクロウの首は何度まで回せるでしょう？",
    answers: ["180度", "240度", "360度", "270度"],
    correct: 3,
    explanation: "フクロウの首は正面から左右にそれぞれ最大約270度まで回せます!",
    image: "images/フクロウ フリー画像.avif"
  },
  {
    question: "次の内、カエルについての知識で間違っているのは?",
    answers: ["お腹の皮膚で水を飲む", "アマガエルには毒がある", "胃袋を吐き出して洗う", "大きく鳴くのはメス"],
    correct: 3,
    explanation: "基本的に大きく鳴くのはオスです!また、ほかのものはすべて本当です!",
    image: "images/アマガエル フリー画像.webp"
  },
  {
    question: "タツノオトシゴについての知識で本当なのは?",
    answers: ["オスが出産する", "雷を察知できる", "20年以上生きる", "性転換できる"],
    correct: 0,
    explanation: "タツノオトシゴは、メスがオスの腹部にある「育児嚢（いくじのう）」という袋に卵を産みつけ、オスが受精させて孵化・成長させたあと、小さな稚魚として海へ送り出します!",
    image: "images/タツノオトシゴ フリー画像.avif"
  },
  {
    question: "ギネスに認定されているハヤブサの急降下時の速度は何キロでしょう？",
    answers: ["280km", "300km", "320km", "340km"],
    correct: 2,
    explanation: "ハヤブサは、ギネス世界記録に「世界一速い鳥」として認定されている鳥で、その速度は約320kmです。ただし、ギネス記録には「急降下時」という条件がつきます!",
    image: "images/ハヤブサ フリー画像.avif"
  }
];

// 現在の問題番号
let currentQuestion = 0;

// 正解数
let score = 0;

// 回答済みかどうか
let answered = false;

// HTMLの要素を取得する
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

const resultMessage = document.getElementById("result-message");
const scoreText = document.getElementById("score");
const retryButton = document.getElementById("retry-button");

const progressBar = document.getElementById("progress-bar");

const animalImage = document.getElementById("animal-image");

// 結果画面の表示に使うHTML要素
const accuracyText = document.getElementById("accuracy");
const resultComment = document.getElementById("result-comment");




function showQuestion() {

  // 回答済み状態をリセット
  answered = false;

  // 現在の問題を取得
  const question = questions[currentQuestion];
  
  // 現在の問題に対応する画像を表示
  animalImage.src = question.image;

  // 画像の説明も変更する
  animalImage.alt = question.question; 

  // 進行状況を計算する
  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  // バーの長さを変更する
  progressBar.style.width = progress + "%";

  // 問題番号を表示
  questionNumber.textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  // 問題文を表示
  questionText.textContent = question.question;

  // 前の選択肢を削除
  answerButtons.innerHTML = "";

  // 正解・不正解の表示をリセット
  feedback.textContent = "";

  // 次の問題ボタンを隠す
  nextButton.hidden = true;

  // 選択肢を1つずつ表示
  question.answers.forEach((answer, index) => {

    // 新しいボタンを作る
    const button = document.createElement("button");

    // ボタンに選択肢の文字を設定
    button.textContent = answer;

    // ボタンを押したときの処理
    button.addEventListener("click", function() {
      checkAnswer(index);
    });

    // HTMLにボタンを追加
    answerButtons.appendChild(button);

  });

}


function checkAnswer(selectedIndex) {

  // すでに回答していたら何もしない
  if (answered) {
    return;
  }

  // 回答済みにする
  answered = true;

  // 現在の問題を取得
  const question = questions[currentQuestion];

  // 選んだ答えが正解か判定
  if (selectedIndex === question.correct) {

    // 正解数を1増やす
    score++;

    // 正解メッセージを表示
    feedback.textContent = "正解！すごい！";

  } else {

    // 不正解メッセージを表示
    feedback.textContent =
      "残念！正解は「" +
      question.answers[question.correct] +
      "」でした！";

  }

  // 解説を追加
  feedback.textContent +=
    "\n" + question.explanation;

  // 改行を表示できるようにする
  feedback.style.whiteSpace = "pre-line";

  // 次の問題ボタンを表示
  nextButton.hidden = false;

  // 回答ボタンを押せないようにする
  const buttons = answerButtons.querySelectorAll("button");

  buttons.forEach(button => {
    button.disabled = true;
  });

}


function nextQuestion() {

  // 次の問題番号に進む
  currentQuestion++;

  // まだ問題が残っているか確認
  if (currentQuestion < questions.length) {

    // 次の問題を表示する
    showQuestion();

  } else {

    // 全問終了したら結果画面へ
    showResult();

  }

}


// 次の問題ボタンを押したときの処理
nextButton.addEventListener("click", nextQuestion);


function showResult() {

  // クイズ画面を隠す
  quizScreen.hidden = true;

  // 結果画面を表示する
  resultScreen.hidden = false;

  // 正解率を計算する
  const accuracy = Math.round(
    (score / questions.length) * 100
  );
 // 得点を表示する
  scoreText.textContent =
    score + " / " + questions.length + " 問正解！";

  // 正解率を表示する
  accuracyText.textContent =
    "正解率：" + accuracy + "%";

  // 得点に応じてコメントを変更する
  if (accuracy === 100) {
    resultComment.textContent =
      "パーフェクト！あなたは動物博士！";

  } else if (accuracy >= 80) {
    resultComment.textContent =
      "すごい！動物についてとても詳しいね！";

  } else if (accuracy >= 50) {
    resultComment.textContent =
      "いい調子！もう少しで動物博士！";

  } else {
    resultComment.textContent =
      "これからもっと詳しくなろう！再挑戦してみてね！";
  }

}


function retryQuiz() {

  // 問題番号を最初に戻す
  currentQuestion = 0;

  // 正解数を0に戻す
  score = 0;

  // 回答状態をリセット
  answered = false;

  // 結果画面を隠す
  resultScreen.hidden = true;

  // クイズ画面を表示する
  quizScreen.hidden = false;

  // 最初の問題を表示する
  showQuestion();

}


// もう一度挑戦ボタンを押したとき
retryButton.addEventListener("click", retryQuiz);


// STARTボタンを押したとき
startButton.addEventListener("click", function() {

  // スタート画面を隠す
  startScreen.hidden = true;

  // クイズ画面を表示する
  quizScreen.hidden = false;

  // 最初の問題を表示する
  showQuestion();

});
