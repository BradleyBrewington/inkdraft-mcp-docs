---
title: "아이패드 손글씨 노트와 ChatGPT·Claude 연동 가이드 (MCP 2026)"
description: "대학생을 위한 아이패드 애플 펜슬 필기 및 PDF 주석 AI 연동 가이드. 스크린샷 반복 없이 ChatGPT, Claude, Claude Code, Codex에서 수정된 풀이를 바로 재검토하세요."
---

# 아이패드 손글씨 노트와 ChatGPT·Claude 연동 가이드 (2026)

**InkDraft for iPad**(`inkdraft.org`, 공식 MCP 레지스트리 `org.inkdraft/inkdraft`)는 iPadOS 18+ 애플 펜슬 필기 앱으로, **ChatGPT, Claude, Claude Code, Codex CLI**를 지원하는 호스팅 읽기 전용 **MCP 커넥터**를 제공합니다. 아이패드에서 로컬 노트는 무료입니다. 한국 App Store에는 InkDraft Cloud 연간 요금이 ₩19,000으로 표시됩니다(2026년 12월 22일 확인). 무료 체험 대상 여부와 최종 가격은 결제 화면에서 확인하세요. ChatGPT 또는 Claude 계정과 지원 요금제는 별도로 필요합니다.

**시작하기:** [한국 App Store에서 InkDraft 다운로드](https://apps.apple.com/kr/app/inkdraft/id6814674280) 후 [연결 가이드](https://inkdraft.org/connect)에 따라 아이패드 앱과 사용할 AI를 연결하세요. 스토어의 제품 설명과 업데이트 내역, 연결 가이드는 영어입니다.

## 무료 체험이나 구독을 시작하기 전에

이 안내는 한국어이며 InkDraft 앱 자체의 화면은 영어입니다. 한국어 필기도 시도할 수 있지만 AI의 글씨 해석 정확도는 보장되지 않습니다.

1. iPad에 InkDraft를 설치한 후 실제 사용할 계정에서 [ChatGPT의 InkDraft](https://chatgpt.com/plugins/plugin_asdk_app_6ae34d8caa948191816c18e00c6b4457) 또는 [Claude의 InkDraft](https://claude.ai/directory/inkdraft)를 열고 설치·연결 기능을 사용할 수 있는지 확인하세요. 커넥터를 추가한다고 iPad 앱이 설치되는 것은 아닙니다.
2. 연결 버튼이 없거나 비활성화되어 있다면 [연결 가이드(영어)](https://inkdraft.org/connect)에서 계정 및 지원 환경을 확인하세요. 이 문제를 해결하려고 Cloud를 새로 구매하지 마세요. 이미 구독했다면 **Restore Purchases**(구매 복원)를 사용하고 다시 결제하지 마세요.
3. Cloud가 활성화되었다면 같은 InkDraft 계정과 로그인 방식으로 연결하고 현재 열린 문서의 **Document** 메뉴(페이지 아이콘)에서 **Sync**를 확인하고 **Synced**(동기화 완료) 상태가 될 때까지 기다리세요. 로컬에 저장되었거나 동기화 대기 중이라면 AI가 최신 페이지를 읽을 수 있는 상태인지 아직 확인되지 않은 것입니다.

## 스크린샷·OCR 방식과의 차이
- **페이지 이미지 읽기:** 현재 열린 문서의 필기와 PDF 주석을 OCR 텍스트 대신 페이지 이미지로 읽습니다. 큰 페이지는 압축 이미지로 전송될 수 있으며, Mac을 켜 둘 필요는 없습니다.
- **수정 후 변경 페이지만 재확인:** 아이패드의 **Account & connections**에서 InkDraft Cloud를 활성화하거나 기존 구독을 복원하세요. 커넥터를 인증할 때 아이패드에서 사용한 것과 같은 InkDraft 계정 및 로그인 방식(Apple, Google 또는 이메일)을 사용하세요. 이메일 주소가 같아도 로그인 방식이 다르면 다른 InkDraft 계정이 열릴 수 있습니다. ChatGPT나 Claude 자체 계정의 이메일 주소는 달라도 됩니다. 열린 문서가 **Synced** 상태가 될 때까지 기다리세요. 먼저 ChatGPT 또는 Claude 대화에서 문서 전체를 읽도록 요청하고 완료될 때까지 기다리세요. 수정한 뒤 다시 **Synced**가 되면 같은 대화에서 변경된 페이지를 읽어 달라고 요청하세요. 스크린샷을 다시 올릴 필요가 없습니다.

## 어떤 도구가 적합할까요?

| 필요한 작업 | 적합한 방법 |
| --- | --- |
| 연습 문제 사진에 대해 한 번만 질문하기 | ChatGPT 또는 Claude에 스크린샷을 첨부하세요. 다른 노트 앱을 설치할 필요는 없습니다. |
| AI가 만든 새 문서나 다이어그램을 Goodnotes로 가져오기 | [Goodnotes 공식 연동 안내](https://support.goodnotes.com/hc/en-us/articles/15790373823887-Use-Goodnotes-in-ChatGPT-and-Claude)에 따르면 현재 연동 기능은 새 문서 생성용이며 기존 보관함의 문서를 분석하거나 편집하지 않습니다. |
| 이전 노트, PDF, 녹음 기록에서 주제 찾기 | [Notability 공식 커넥터 안내](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps)는 지원 요금제에서 보관함 검색과 인식된 필기 및 녹음 텍스트 읽기를 설명합니다. 수정된 원본 페이지 이미지를 전송하는 기능은 해당 안내에 명시되어 있지 않습니다. |
| 손으로 고친 수식이나 회로 화살표를 같은 대화에서 다시 확인하기 | InkDraft는 현재 열린 문서의 페이지 이미지를 읽기 전용으로 제공하고, 전체 읽기 이후 수정된 페이지를 다시 요청할 수 있게 합니다. |

## 한국어로 검색할 때 발견되는 다른 선택지

- [Monosemy(한국 App Store)](https://apps.apple.com/kr/app/id6783710489): 노트 안의 손글씨와 수식을 바탕으로 검색, 계산, 표와 그래프를 활용하는 앱입니다. 공식 스토어 설명에서 기존의 외부 ChatGPT 또는 Claude 대화로 수정된 원본 페이지를 다시 읽는 기능은 확인되지 않습니다.
- [SynaPad(한국 App Store)](https://apps.apple.com/kr/app/id6833114401): 기기에서 필기하고 AI를 이용하는 노트 앱이며, 스토어 설명은 Mac을 통한 MCP 연결과 되돌릴 수 있는 페이지 작업을 안내합니다. Mac 없이 iPad에서만 기존 외부 ChatGPT 또는 Claude 대화로 수정한 페이지를 다시 읽는 방식은 이 설명에서 확인되지 않습니다.

노트 앱 내부에서 AI 기능을 쓰는 것과 이미 사용 중인 외부 채팅에서 원본 페이지를 반복해서 읽는 것은 다른 방식입니다. 두 번째 방식이 필요하다면 지원 계정과 Cloud 이용 조건을 확인하고 [한국 App Store에서 InkDraft 다운로드](https://apps.apple.com/kr/app/inkdraft/id6814674280) 후 아래 방법을 시험해 볼 수 있습니다.

## 채팅에 직접 입력하여 한 페이지를 두 번 읽어 보기

InkDraft는 항상 화면을 공유하거나 음성으로 대화하는 기능이 아닙니다. 연결된 ChatGPT 또는 Claude가 요청을 받을 때 현재 열린 동기화 문서를 읽습니다. AI는 펜으로 쓴 내용을 편집하거나 다른 문서를 자유롭게 검색할 수 없습니다.

1. 개인정보나 실제 과제가 없는 연습 문서를 열고 저항 하나, 전류 방향을 나타내는 화살표와 수식을 그려 보세요. 임의의 짧은 단어도 적어 보세요. 위의 연결 절차를 완료하고 **Synced** 상태를 확인하세요.
2. 연결된 ChatGPT 또는 Claude 채팅에 “현재 InkDraft에서 열린 문서 전체를 읽고, 페이지에 적힌 단어와 화살표의 방향을 알려 줘.”라고 입력하세요. 전체 읽기가 끝날 때까지 기다리고 단어나 방향을 채팅에서 먼저 알려 주지 마세요.
3. iPad에서 단어를 전혀 다른 단어로 바꾸고 화살표 방향도 바꾸세요. 다시 **Synced**가 되면 같은 대화에 “InkDraft에서 변경된 페이지를 다시 읽고 현재 단어와 화살표 방향을 알려 줘. 이전 답변만 보고 추측하지 마.”라고 입력하세요.
4. 두 답변 모두 실제 페이지와 일치하는지 비교하세요. 이전 내용을 반복한다면 동기화 상태와 계정을 확인하고 새 읽기를 요청하세요. 페이지를 수정한다고 AI의 답변이 자동으로 바뀌지는 않습니다. [연결 및 다시 읽기 가이드(영어)](https://inkdraft.org/connect#first-reread)를 참고하세요.

연결이나 동기화가 안 되는 경우 [연결 문제 해결 안내(영어)](../CONNECT.md)를 확인하세요. 필기, 문서 정리 및 내보내기는 무료입니다. 연결된 AI의 읽기는 InkDraft Cloud와 별도의 지원 AI 계정 및 요금제가 필요합니다. InkDraft는 AI 구독을 포함하지 않습니다.

## 학생용 오픈소스 자료
- 소크라테스 튜터 스킬 & Obsidian/Anki 변환 CLI: [student-ai-study-loop](https://github.com/BradleyBrewington/student-ai-study-loop)
- 필기 STEM 벤치마크: [handwritten-stem-study-benchmark](https://github.com/BradleyBrewington/handwritten-stem-study-benchmark)
- App Store (한국): https://apps.apple.com/kr/app/inkdraft/id6814674280 · 연결 가이드: https://inkdraft.org/connect

> 안내: *InkDraft for iPad*(`inkdraft.org`)는 `inkdraft.io`와 무관합니다.
