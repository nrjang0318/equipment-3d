// 라이선스 문자열을 보고 상업적 이용·변형 가능 여부를 분류한다. (일반적인 해석 기준, 법률 자문 아님)
// 반환값: { commercial, modify } 각각 'yes' | 'cond' | 'no' | 'unknown', note: 조건 설명
export function licenseFlags(license = '') {
  const s = license.toLowerCase();
  if (!s || /없음|미표기|todo|none stated/.test(s)) {
    return { commercial: 'unknown', modify: 'unknown', note: '저장소에 라이선스가 명시되어 있지 않아 권리자에게 확인이 필요합니다.' };
  }
  if (/cc[- ]?by[- ]?nc/.test(s) || /non-?commercial|비상업/.test(s)) {
    return { commercial: 'no', modify: /-nd/.test(s) ? 'no' : 'cond', note: '비상업적 용도로만 쓸 수 있습니다.' };
  }
  if (/cc[- ]?by[- ]?nd/.test(s)) {
    return { commercial: 'yes', modify: 'no', note: '출처를 표시하면 상업적으로 쓸 수 있지만, 수정·변환한 결과물은 배포할 수 없습니다.' };
  }
  if (/gpl/.test(s)) {
    return { commercial: 'cond', modify: 'cond', note: '상업적 이용·수정은 가능하지만, 배포할 때 같은 GPL 조건으로 원본·수정본을 공개해야 합니다.' };
  }
  if (/제공 조건|이용 조건/.test(s)) {
    return { commercial: 'cond', modify: 'cond', note: '코드는 오픈소스지만 3D 형상(메시)에는 제조사의 별도 이용 조건이 붙어 있습니다. 제조사 조건을 확인하세요.' };
  }
  if (/cc0|public domain|퍼블릭 도메인|mit-0/.test(s)) {
    return { commercial: 'yes', modify: 'yes', note: '조건 없이 자유롭게 쓸 수 있습니다.' };
  }
  if (/cc[- ]?by[- ]?sa/.test(s)) {
    return { commercial: 'yes', modify: 'cond', note: '출처 표시가 필요하고, 수정본은 같은 라이선스로 공개해야 합니다.' };
  }
  if (/mit|apache|bsd|cc[- ]?by/.test(s)) {
    return { commercial: 'yes', modify: 'yes', note: '저작권·라이선스 고지를 유지하면 상업적 이용과 수정이 모두 가능합니다.' };
  }
  return { commercial: 'unknown', modify: 'unknown', note: '자동으로 분류하지 못한 라이선스입니다. 원문을 확인하세요.' };
}

const MARK = { yes: '가능', cond: '조건부', no: '불가', unknown: '확인 필요' };
export function licenseBadges(license) {
  const f = licenseFlags(license);
  const b = (label, v) => `<span class="lic ${v}" title="${f.note}">${label} ${MARK[v]}</span>`;
  return `<div class="licrow">${b('상업적 이용', f.commercial)}${b('변형', f.modify)}</div><div class="licnote">${f.note}</div>`;
}
