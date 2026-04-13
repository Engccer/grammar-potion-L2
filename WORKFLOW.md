# Grammar Potion Lab L2 제작 워크플로우

## 개요

Lesson 2 Grammar Plus 워크시트(현재진행형, 조동사 can/will)를 Grammar Potion Lab 게임으로 변환.
L1의 index.html을 템플릿으로 사용, 데이터만 교체.

## 입력 자료

- `Worksheets/인쇄/Lesson 2/L2_Grammar Plus.hwp` → HWP→HWPX→MD 파싱
- `Worksheets/인쇄/Lesson 2/L2_Grammar Plus_정답.hwp` → 동일 경로로 파싱

## 데이터 구조

- Chapter 1: 현재진행형 (Potion of Progress) — 4 recipe steps + 8 exercises
- Chapter 2: 조동사 can, will (Potion of Possibility) — 4 recipe steps + 8 exercises

## TTS 생성

- ElevenLabs v3 모델, Seojin 음성 (Korean male)
- feedback_correct/feedback_wrong: L1에서 WAV 복사 (Gemini Kore 음성)
- 나머지 11개: ElevenLabs MP3
- 번들: audio_data.js (WAV + MP3 혼합, 브라우저 decodeAudioData 호환)

## 효과음

- sfx_data.js: L1에서 복사 (동일 효과음 번들)

## 배포

```bash
cd grammar-potion-L2
git init && git add index.html *.js *.png WORKFLOW.md
git commit -m "Game: L2 Grammar Potion Lab"
gh repo create grammar-potion-L2 --public --source=. --push --description "Grammar Potion Lab - Lesson 2"
gh api repos/Engccer/grammar-potion-L2/pages -X POST \
  -f "build_type=legacy" -f "source[branch]=master" -f "source[path]=/"
```
