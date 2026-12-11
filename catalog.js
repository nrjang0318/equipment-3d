// 설비 3D 모델 라이브러리 카탈로그.
// access: 'view' = 브라우저에서 바로 불러와 GLB로 내보낼 수 있는 모델 (공개 저장소에서 실행 시점에 직접 로드)
//         'link' = 제조사·라이브러리 사이트에서 직접 내려받아야 하는 자료 (링크만 제공)
import { DATASET_PATHS } from './data/dataset-paths.js';
import { EXTRA_VIEW } from './data/extra-view.js';
import { LINKS } from './data/links.js';
import { GENERIC_ASSETS, LIBRARY_LINKS } from './data/assets-generic.js';

const RAW = 'https://raw.githubusercontent.com';

export const CATEGORIES = {
  industrial: '산업용 로봇',
  cobot: '협동로봇',
  mobile: '모바일·물류 로봇',
  humanoid: '휴머노이드',
  gripper: '그리퍼·엔드이펙터',
  sensor: '센서·비전',
  peripheral: '로봇 주변장치',
  conveyor: '컨베이어·물류 설비',
  cell: '셀 인프라·안전',
  machine: '공작기계·생산장비',
  control: '제어·공압 부품',
  library: '3D 라이브러리 사이트',
};

// 제조사: 표시 이름, 국가, 검색 별칭
export const MAKERS = {
  hyundai: { name: 'HD현대로보틱스', country: 'KR', aliases: ['현대', '현대로보틱스', 'hd현대', 'hyundai', 'hdr'] },
  doosan: { name: '두산로보틱스', country: 'KR', aliases: ['두산', 'doosan', 'dsr'] },
  rainbow: { name: '레인보우로보틱스', country: 'KR', aliases: ['레인보우', '삼성', 'samsung', 'rainbow'] },
  abb: { name: 'ABB', country: 'CH', aliases: ['abb', '에이비비', 'irb'] },
  fanuc: { name: 'FANUC', country: 'JP', aliases: ['fanuc', '화낙', '파낙'] },
  kuka: { name: 'KUKA', country: 'DE', aliases: ['kuka', '쿠카'] },
  staubli: { name: 'Stäubli', country: 'CH', aliases: ['staubli', '스토브리', '스토블리'] },
  ur: { name: 'Universal Robots', country: 'DK', aliases: ['ur', 'universal', '유니버설', '유니버설로봇'] },
  robotiq: { name: 'Robotiq', country: 'CA', aliases: ['robotiq', '로보틱'] },
  onrobot: { name: 'OnRobot', country: 'DK', aliases: ['onrobot', '온로봇'] },
  franka: { name: 'Franka Robotics', country: 'DE', aliases: ['franka', 'panda', '프랑카'] },
  mir: { name: 'MiR', country: 'DK', aliases: ['mir', 'mobile industrial robots', '미르'] },
};

export function makerOf(key, fallbackName, country) {
  if (!MAKERS[key]) MAKERS[key] = { name: fallbackName || key, country: country || '', aliases: [] };
  return MAKERS[key];
}
export const makerKey = (name) => name.toLowerCase().replace(/[^a-z0-9가-힣]/g, '');

const spec = (kg, m) => (m ? `가반하중 ${kg}kg · 리치 약 ${m}m` : `가반하중 ${kg}kg`);

// ---------- 1) 한국 제조사 공식 저장소 ----------
const HDR = `${RAW}/hyundai-robotics/hdr_description/jazzy`;
const DSR = `${RAW}/DoosanRobotics/doosan-robot2/jazzy/dsr_description2`;
const RBP = `${RAW}/RainbowRobotics/rbpodo_ros2/main/rbpodo_description`;
const RBY = `${RAW}/RainbowRobotics/rby1-sdk/main/models/rby1a/urdf`;

const korea = [
  ...[
    ['ha006b', 'HA006B', spec(6), ['아크용접', '용접']], ['hh020', 'HH020', spec(20), ['핸들링']],
    ['hdf7_9', 'HDF7-9', spec(7, 0.9), []], ['hdf8_8', 'HDF8-8', spec(8, 0.8), []],
    ['hdr10l_19', 'HDR10L-19', spec(10, 1.9), []], ['hdr20_17', 'HDR20-17', spec(20, 1.7), []],
    ['hdr35_20', 'HDR35-20', spec(35, 2.0), []], ['hdr50_22', 'HDR50-22', spec(50, 2.2), []],
    ['hdr220_26', 'HDR220-26', spec(220, 2.6), ['스폿용접', '대형', '차체']],
  ].map(([id, model, desc, kw]) => ({
    id: `hyundai-${id}`, maker: 'hyundai', category: 'industrial', model, desc, keywords: kw,
    urdf: `${HDR}/urdf/robots/${id}/${id}.urdf.xacro`, packages: { hdr_description: HDR }, xacroLite: true,
    repo: 'hyundai-robotics/hdr_description', license: 'BSD-3-Clause', official: true,
  })),
  ...[
    ['m0609', 6, 0.9], ['m0617', 6, 1.7], ['m1013', 10, 1.3], ['m1509', 15, 0.9], ['h2017', 20, 1.7],
    ['h2515', 25, 1.5], ['a0509', 5, 0.9], ['a0912', 9, 1.2], ['e0509', 5, 0.9], ['p3020', 30, 2.0],
  ].map(([id, kg, m]) => ({
    id: `doosan-${id}`, maker: 'doosan', category: 'cobot', model: id.toUpperCase(), desc: spec(kg, m),
    keywords: id === 'p3020' ? ['팔레타이징', '적재'] : [],
    urdf: `${DSR}/urdf/${id}.white.urdf`, packages: { dsr_description2: DSR },
    repo: 'DoosanRobotics/doosan-robot2', license: 'Apache-2.0', official: true,
  })),
  ...[
    ['rb3_730es_u', 'RB3-730ES', 3, 0.73], ['rb3_1200e', 'RB3-1200E', 3, 1.2], ['rb5_850e', 'RB5-850E', 5, 0.85],
    ['rb6_1700e_u', 'RB6-1700E', 6, 1.7], ['rb10_1300e', 'RB10-1300E', 10, 1.3], ['rb16_900e', 'RB16-900E', 16, 0.9],
    ['rb20_1900es_u', 'RB20-1900ES', 20, 1.9], ['rb30_1400es_u', 'RB30-1400ES', 30, 1.4],
  ].map(([id, model, kg, m]) => ({
    id: `rainbow-${id}`, maker: 'rainbow', category: 'cobot', model, desc: spec(kg, m), keywords: [],
    urdf: `${RBP}/robots/${id}.urdf`, packages: { rbpodo_description: RBP },
    repo: 'RainbowRobotics/rbpodo_ros2', license: '저장소에 라이선스 미표기 (사용 전 확인 필요)', official: true,
  })),
  {
    id: 'rainbow-rby1a', maker: 'rainbow', category: 'humanoid', model: 'RB-Y1',
    desc: '바퀴형 양팔 휴머노이드 (모바일 매니퓰레이터)', keywords: ['양팔', '모바일', 'rby1', 'humanoid'],
    urdf: `${RBY}/model.urdf`, workingPath: `${RBY}/`, packages: {},
    repo: 'RainbowRobotics/rby1-sdk', license: 'Apache-2.0', official: true,
  },
];

// ---------- 2) 미리 풀어 둔 URDF 데이터셋 (ABB·FANUC·KUKA·Stäubli·UR 등) ----------
const DS = `${RAW}/Daniella1/urdf_files_dataset/main/urdf_files`;
const DS_GROUP = {
  abb: ['abb', 'industrial', 'Apache-2.0', 'ros-industrial/abb'],
  fanuc: ['fanuc', 'industrial', 'BSD-3-Clause', 'ros-industrial/fanuc'],
  kuka: ['kuka', 'industrial', 'Apache-2.0', 'ros-industrial/kuka_experimental'],
  staubli: ['staubli', 'industrial', 'Apache-2.0', 'ros-industrial/staubli_experimental'],
  universal_robots: ['ur', 'cobot', 'Apache-2.0 (메시는 Universal Robots 제공 조건)', 'ros-industrial/universal_robot'],
  robotiq: ['robotiq', 'gripper', 'BSD', 'ros-industrial/robotiq'],
  franka_emika: ['franka', 'cobot', 'Apache-2.0', 'frankaemika/franka_ros'],
  mir_description: ['mir', 'mobile', 'BSD-3-Clause', 'DFKI-NI/mir_robot'],
  osaka_university_onrobot: ['onrobot', 'gripper', 'MIT', 'Osaka-University-Harada-Laboratory/onrobot'],
};
const COBOT_HINT = /^(cr\d|crx|crb|yumi|gofa)/;

function prettyModel(group, file) {
  let m = file.replace(/\.urdf$/, '').replace(/_model$/, '');
  if (group === 'robotiq') return m.replace('robotiq_arg2f_', '2F-').replace('robotiq_', '').toUpperCase();
  if (group === 'osaka_university_onrobot') return m.replace('onrobot_', '').replace(/_/g, ' ').toUpperCase();
  if (group === 'mir_description') return 'MiR100';
  if (group === 'universal_robots') return m.replace(/^ur/, 'UR');
  if (group === 'fanuc') {
    m = m.toUpperCase().replace(/^LRMATE/, 'LR Mate ').replace(/^(CRX|CR|M|R)(\d+)/, '$1-$2');
    return m.replace(/I([A-D])/, 'i$1').replace(/(i[A-D])(.+)$/, '$1/$2');
  }
  return m.toUpperCase().replace(/_/g, '-');
}

const dataset = DATASET_PATHS.map((p) => {
  const seg = p.split('/');
  const gi = seg.indexOf('xacro_generated') + 1;
  const group = seg[gi];
  const def = DS_GROUP[group];
  if (!def) return null;
  const [maker, cat, license, origin] = def;
  const file = seg[seg.length - 1];
  const pkgBase = `${DS}/${seg.slice(0, group === 'mir_description' ? gi : gi + 1).join('/')}`;
  const model = prettyModel(group, file);
  const base = file.replace(/\.urdf$/, '');
  return {
    id: `${maker}-${base}`.toLowerCase(), maker, model,
    category: cat === 'industrial' && COBOT_HINT.test(base) ? 'cobot' : cat,
    desc: cat === 'gripper' ? '그리퍼' : cat === 'mobile' ? '자율주행 물류 로봇 (AMR)' : '6축 다관절 로봇',
    keywords: [base],
    urdf: `${DS}/${p}`, pkgBase,
    repo: 'Daniella1/urdf_files_dataset', origin, license, official: false,
  };
}).filter(Boolean);

// ---------- 3) 조사로 추가된 바로 보기 모델 ----------
const extra = [...EXTRA_VIEW, ...GENERIC_ASSETS].map((e, i) => {
  const key = e.makerKey || makerKey(e.maker);
  makerOf(key, e.maker, e.country);
  const root = e.repo ? `${RAW}/${e.repo}/${e.branch}` : '';
  const packages = {};
  for (const [name, path] of Object.entries(e.pkg || {})) packages[name] = path ? `${root}/${path}` : root;
  return {
    id: `${key}-${i}-${e.model}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    maker: key, category: e.category, model: e.model, desc: e.desc || CATEGORIES[e.category], keywords: e.keywords || [],
    urdf: e.urdf ? `${root}/${e.urdf}` : undefined,
    mesh: e.meshUrl || (e.mesh ? `${root}/${e.mesh}` : undefined),
    page: e.page, pageLabel: e.pageLabel,
    meshScale: e.meshScale, zUp: e.zUp, rewrites: e.rewrites, origin: e.origin, xacro: e.xacro, xacroArgs: e.xacroArgs,
    pkgBase: e.pkgRoot !== undefined ? (e.pkgRoot ? `${root}/${e.pkgRoot}` : root) : undefined,
    workingPath: e.urdf ? `${root}/${e.urdf.replace(/[^/]+$/, '')}` : '',
    packages, repo: e.repo, license: e.license, official: !!e.official,
  };
});

// ---------- 4) 링크형 자료 (제조사 CAD 다운로드, 라이브러리 사이트) ----------
const links = [...LINKS, ...LIBRARY_LINKS].map((l, i) => {
  const key = l.makerKey || makerKey(l.maker);
  makerOf(key, l.maker, l.country);
  return {
    id: `link-${key}-${i}`, access: 'link', maker: key, category: l.category, model: l.title,
    desc: l.covers, keywords: l.keywords || [], url: l.url, formats: l.formats || [], login: l.login, note: l.note || '',
  };
});

const seen = new Set();
const views = [...korea, ...extra, ...dataset].filter((e) => {
  const k = `${e.maker}|${e.model.toLowerCase().replace(/[^a-z0-9가-힣]/g, '')}`;
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});
export const CATALOG = views.map((e) => ({ access: 'view', ...e })).concat(links);
