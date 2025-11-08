// ----- 게임 변수 설정 -----
let player;
let mom;
let score = 0;
let gameState = 'playing'; // 'playing' 또는 'quiz'

// ----- 수학 퀴즈 변수 -----
let num1, num2, correctAnswer;
let answerInput;
let submitButton;

// ----- 1. 게임 준비 (최초 1회 실행) -----
function setup() {
  createCanvas(600, 400); // 600x400 크기의 캔버스 생성

  // 플레이어 캐릭터 설정 (위치, 크기, 속도)
  player = {
    x: 100,
    y: height / 2,
    size: 30,
    speed: 3
  };

  // 엄마 캐릭터 설정 (위치, 크기, 속도)
  mom = {
    x: width - 100,
    y: height / 2,
    size: 40,
    speed: 1 // 엄마가 플레이어보다 느리게 설정
  };

  // ----- HTML 요소를 사용한 퀴즈 입력창과 버튼 생성 -----
  
  // 정답 입력창
  answerInput = createInput('');
  answerInput.position(width / 2 - 80, height / 2 + 20);
  answerInput.hide(); // 처음에는 숨김

  // '제출' 버튼
  submitButton = createButton('제출');
  submitButton.position(answerInput.x + answerInput.width + 10, answerInput.y);
  submitButton.mousePressed(checkAnswer); // 버튼 누르면 checkAnswer 함수 실행
  submitButton.hide(); // 처음에는 숨김
}

// ----- 2. 게임 실행 (지속적으로 반복) -----
function draw() {
  background(220); // 배경색 회색

  if (gameState === 'playing') {
    // 'playing' 상태일 때: 게임 진행
    movePlayer();
    moveMom();
    checkCollision();
    
    drawCharacters();

  } else if (gameState === 'quiz') {
    // 'quiz' 상태일 때: 퀴즈 표시
    drawQuiz();
  }

  // 점수판은 항상 표시
  drawScore();
}

// ----- 3. 캐릭터 그리기 -----
function drawCharacters() {
  // 플레이어 (파란색)
  fill(0, 0, 255);
  noStroke();
  ellipse(player.x, player.y, player.size, player.size);

  // 엄마 (빨간색)
  fill(255, 0, 0);
  noStroke();
  ellipse(mom.x, mom.y, mom.size, mom.size);
}

// ----- 4. 플레이어 움직임 (방향키) -----
function movePlayer() {
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
  }
  if (keyIsDown(UP_ARROW)) {
    player.y -= player.speed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    player.y += player.speed;
  }

  // 플레이어가 화면 밖으로 나가지 않도록 제한
  player.x = constrain(player.x, player.size / 2, width - player.size / 2);
  player.y = constrain(player.y, player.size / 2, height - player.size / 2);
}

// ----- 5. 엄마 움직임 (플레이어 추적) -----
function moveMom() {
  // 플레이어 방향으로 천천히 이동
  if (player.x > mom.x) {
    mom.x += mom.speed;
  } else {
    mom.x -= mom.speed;
  }

  if (player.y > mom.y) {
    mom.y += mom.speed;
  } else {
    mom.y -= mom.speed;
  }
}

// ----- 6. 충돌 확인 -----
function checkCollision() {
  // 플레이어와 엄마 사이의 거리 계산
  let d = dist(player.x, player.y, mom.x, mom.y);

  // 두 원의 반지름 합보다 거리가 가까우면 충돌!
  if (d < (player.size / 2) + (mom.size / 2)) {
    // 충돌 발생!
    startQuiz();
  }
}

// ----- 7. 점수 표시 -----
function drawScore() {
  fill(0);
  textSize(20);
  textAlign(LEFT, TOP);
  text('점수: ' + score, 10, 10);
}

// ----- 8. 퀴즈 시작 -----
function startQuiz() {
  gameState = 'quiz'; // 게임 상태를 'quiz'로 변경

  // 간단한 1~9 사이의 덧셈 문제 생성
  num1 = floor(random(1, 10));
  num2 = floor(random(1, 10));
  correctAnswer = num1 + num2;

  // 숨겨뒀던 입력창과 버튼을 표시
  answerInput.show();
  submitButton.show();
}

// ----- 9. 퀴즈 문제 표시 -----
function drawQuiz() {
  // 캐릭터들을 먼저 그려서 퀴즈 화면이 위에 보이게 함
  drawCharacters(); 
  
  // 반투명한 검은색 배경
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);

  // 퀴즈 문제 텍스트
  fill(255);
  textSize(32);
  textAlign(CENTER, CENTER);
  text(`수학 문제!`, width / 2, height / 2 - 60);
  text(`${num1} + ${num2} = ?`, width / 2, height / 2 - 20);
}

// ----- 10. 정답 확인 (제출 버튼 눌렀을 때) -----
function checkAnswer() {
  let userAnswer = parseInt(answerInput.value()); // 입력값을 숫자로 변환

  if (userAnswer === correctAnswer) {
    // 정답일 때
    score += 10; // 10점 추가
    alert('정답입니다! +10점');
  } else {
    // 오답일 때
    score -= 5; // 5점 감점
    alert('틀렸습니다... 정답은 ' + correctAnswer + ' 입니다. -5점');
  }

  // 퀴즈가 끝났으니 게임 재시작
  resetGame();
}

// ----- 11. 게임 리셋 (퀴즈 푼 후) -----
function resetGame() {
  gameState = 'playing'; // 게임 상태를 다시 'playing'으로

  // 입력창과 버튼 숨기기
  answerInput.value(''); // 입력창 비우기
  answerInput.hide();
  submitButton.hide();

  // 캐릭터 위치 초기화 (서로 멀리 떨어뜨림)
  player.x = 100;
  player.y = height / 2;
  mom.x = width - 100;
  mom.y = height / 2;
}