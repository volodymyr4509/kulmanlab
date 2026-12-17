---
title: Export Manager — 도면을 DXF 또는 JSON으로 다운로드
description: "현재 도면을 DXF 또는 JSON으로 내려받고, 포함할 객체 유형과 스타일을 고릅니다. 두 형식 모두 형상, 텍스트, 치수, 지시선, 해치, 솔리드, 블록 참조와 레이어, 선종류를 담습니다."
keywords: [CAD DXF 내보내기, CAD 파일 내보내기, 브라우저에서 DXF 다운로드, DXF 온라인 저장, JSON CAD 내보내기, KulmanLab 내보내기, CAD 파일 다운로드, DXF 내보내기, 도면을 파일로 저장, DXF 다운로드]
group: file
order: 6
---

# Export Manager

`exportmanager` 명령은 현재 도면을 파일 시스템으로 내려받습니다. 다른 CAD 도구와의 호환을 위한 **DXF** 또는 KulmanLab CAD 안에서 온전히 저장하기 위한 **JSON** 형식입니다. 파일에 무엇을 넣을지는 하나의 체크 목록이 결정합니다.

## 내보내는 방법

1. 파일 패널에서 툴바의 **Export** 버튼(다운로드 아이콘)을 클릭하거나 터미널에 `exportmanager`를 입력합니다.
2. **Export Manager** 팝업이 도면의 객체 유형 목록과 스타일 목록과 함께 열리며, 각 행에는 체크박스와 개수가 있습니다.
3. 빼고 싶은 항목의 체크를 해제하십시오. 처음에는 모두 체크되어 있습니다.
4. **Export JSON** 또는 **Export DXF**를 누르십시오. 파일이 기본 다운로드 폴더로 내려받아지고 팝업이 닫힙니다.

내보내지 않고 팝업을 닫으려면 `Escape`를 누르세요.

## 내보낼 대상 고르기

**객체** 목록에는 다음 중 도면에 실제로 있는 유형마다 한 행씩 표시됩니다:

Lines · Circles · Arcs · Ellipses · Polylines · Splines · Points · Text · Radius Dimensions · Diameter Dimensions · Angular Dimensions · Linear Dimensions · Leaders · Hatches · Solids · Block References

**스타일** 목록에는 텍스트 스타일, 지시선 스타일, 치수 스타일의 세 행이 있습니다. 하나를 해제하면 파일에는 `Standard` 같은 내장 스타일만 남습니다.

- **하나의 선택이 두 형식에 모두 적용됩니다.** 해제한 항목은 **Export JSON**을 누르든 **Export DXF**를 누르든 빠집니다.
- **목록 머리글의 체크박스**는 목록 전체를 선택하거나 해제합니다.
- **개수는 그 시점의 값입니다.** 팝업을 열 때 집계됩니다. 닫았다 다시 열면 새로 집계됩니다.
- **Entity 목록은 모델 공간을 대상으로 합니다.** 모델 공간의 객체만 세고 걸러 냅니다. 배치에 그렸거나 블록 정의 안에 있는 것은 무엇을 체크하든 파일에 기록됩니다.
- **삭제되는 것은 없습니다.** 체크 해제는 내보내는 파일만 다듬을 뿐, 도면 자체는 그대로입니다.

**Linear Dimensions**는 선형·정렬·연속 치수를 아우릅니다. 서로 다른 세 명령이 만드는 하나의 엔티티 유형이며, 반지름·지름·각도는 각각 별도의 행을 갖습니다.

절단용 파일을 만들려면 Text, 치수 행들, Leaders, Hatches의 체크를 해제한 뒤 **Export DXF**를 누르면 모델 공간에는 절단용 형상만 남습니다 — [레이저 절단용 DXF 준비하기](/ko/blog/prepare-dxf-for-laser-cutting/) 참고.

## 형식 선택

| 형식 | 확장자 | 최적 용도 | 제한 사항 |
|------|--------|----------|-----------|
| **JSON**(기본) | `.json` | KulmanLab CAD에서 다시 열기 위한 작업 저장 | 다른 CAD 도구와 호환되지 않음 |
| **DXF** | `.dxf` | FreeCAD, LibreCAD 등과 공유 | 얼마나 남는지는 여는 응용 프로그램에 따라 다릅니다 |

**JSON을 사용해야 할 때:** 작업의 완전한 사본을 저장하고 싶을 때는 언제나. JSON은 KulmanLab의 기본 형식이며 치수, 지시선, hatch, 모든 레이어 데이터를 포함하여 모든 엔티티를 정확하게 보존합니다.

**DXF를 사용해야 할 때:** 다른 CAD 애플리케이션을 사용하는 사람에게 도면을 전달해야 할 때. 내보낸 파일은 AC1032 DXF 형식을 사용하며 대부분의 DXF 호환 도구에서 열 수 있습니다.

## 형식별로 내보내지는 항목

### JSON 내보내기

모든 엔티티 유형이 포함됩니다:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- 치수(linear, aligned, continued, radius, diameter, 각도)
- Leaders(멀티리더)
- Hatches(패턴, 스케일, 각도, 원점 포함)
- Layers 및 Linetypes
- 배치와 그 뷰포트, 그리고 텍스트·지시선·치수 스타일
- 솔리드와 블록 참조(그리는 블록 포함)

### DXF 내보내기

모든 엔티티 유형이 포함됩니다:

- Lines, Circles, Arcs, Ellipses, Polylines(`LWPOLYLINE`으로 내보내짐), Splines, Points
- Text: 글꼴, 높이, 굵게, 기울임꼴, 밑줄, 취소선 등 구간별 서식과 함께 `MTEXT`로 씀
- 치수(linear, aligned, continued, radius, diameter, 각도)
- Leaders(멀티리더)
- Hatches(패턴, 스케일, 각도, 원점 포함)
- Layers 및 Linetypes
- 레이아웃: 이름, 용지 크기, 탭 순서, 각 레이아웃에 그려진 모든 것, 축척과 잠금을 포함한 뷰포트 — 파일을 다시 열어도 레이아웃이 그대로 돌아옵니다
- 솔리드는 `SOLID`로, 블록 참조는 속성 값과 함께 `INSERT`로 쓰고, 블록은 블록 정의로 씀

파일은 AC1032 DXF로 작성되므로, KulmanLab에서 내보낸 도면은 맨 형상으로 도착하지 않고 다른 DXF 지원 도구에서도 주석이 온전한 상태로 열립니다.

받는 쪽 응용 프로그램이 그것을 어떻게 처리하는지는 여전히 제각각입니다 — DXF 지원 범위는 도구마다 다르고, 오래된 도구는 새 도구가 읽는 엔티티를 무시할 수 있습니다. 도면이 어디서나 똑같이 보여야 한다면 [Print Manager](../print-manager/)으로 PDF나 이미지로 담는 편이 낫습니다.

## DXF 단위

목록 아래의 **DXF 단위** 목록은 파일에 어떤 단위를 선언할지 정합니다: 밀리미터(기본값), 센티미터, 미터, 인치, 피트 또는 단위 없음. 숫자는 그린 그대로 기록되고 선언된 단위만 바뀝니다. 레이저 절단기나 다른 CAD 도구는 이 단위를 읽어 부품 크기를 정합니다. 이 목록은 Export Manager를 열 때마다 [옵션](../options/)의 **단위** 행에서 시작합니다. 여기서 고른 단위는 그 내보내기에만 적용되며, 다음 내보내기는 다시 옵션에서 시작합니다.

## 내보낸 파일 이름

다운로드된 파일은 현재 도면 파일의 이름을 따서 명명됩니다(예: `myplan.json`). 확장자는 선택한 형식에 맞게 변경됩니다. 한 번도 이름을 지정하지 않은 도면은 `drawing.dxf` 또는 `drawing.json`으로 내보내집니다.

## Export Manager와 Print Manager의 차이

| 기능 | Export Manager | Print Manager |
|------|-----------------|-----------------|
| 출력 | 벡터 소스 파일(.dxf / .json) | 래스터 이미지(.png / .jpeg / .webp / .pdf) |
| 다른 도구에서 편집 가능 | 예(DXF) | 아니오 |
| Layers 및 Linetypes 보존 | 예 | 아니오(평면으로 렌더링) |
| 치수 및 지시선 캡처 | 예 | 예 |

편집 가능한 파일이 필요할 때는 **Export Manager**를 사용하세요. 시각적 스냅샷이 필요할 때는 [Print Manager](../print-manager/)를 사용하세요.

## 관련 명령어

- [Import](../import/) — DXF 또는 JSON 파일 열기
- [Print Manager](../print-manager/) — 캔버스를 PNG, JPEG, WebP, 또는 PDF 이미지로 내보내기
- [File Manager](../file-manager/) — 브라우저 저장소에 저장된 도면 탐색
