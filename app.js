import { licenseFlags, licenseBadges } from './license.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { ColladaLoader } from 'three/addons/loaders/ColladaLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import URDFLoader from 'urdf-loader';
import { CATALOG, CATEGORIES, MAKERS } from './catalog.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const COUNTRY = { KR: '한국', JP: '일본', DE: '독일', CH: '스위스', DK: '덴마크', US: '미국', CA: '캐나다', CN: '중국', TW: '대만', IT: '이탈리아', FR: '프랑스', SE: '스웨덴', ES: '스페인', AT: '오스트리아', NL: '네덜란드', GB: '영국' };

// ---------- 3D 뷰어 ----------
const view = $('view');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
view.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f1215);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(3, 6, 4);
scene.add(sun);
scene.add(new THREE.GridHelper(10, 40, 0x3a4450, 0x232a32));

const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 200);
camera.position.set(2.5, 1.8, 2.5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

function resize() {
  const w = view.clientWidth, h = view.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(view);
resize();
renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });

// ---------- 상태 ----------
let current = null;      // { item, root, robot }
let selectedId = null;
let loadToken = 0;
const filter = { q: '', cat: 'all', maker: 'all', access: 'all' };
let listLimit = 150;

function setStatus(text) {
  const el = $('status');
  el.hidden = !text;
  el.textContent = text || '';
}

// ---------- 모델 로딩 ----------
function toStandard(m) {
  const s = new THREE.MeshStandardMaterial({
    color: m.color ? m.color.clone() : new THREE.Color(0.8, 0.8, 0.8),
    map: m.map || null,
    roughness: 0.55,
    metalness: 0.2,
    transparent: !!m.transparent,
    opacity: m.opacity ?? 1,
    side: m.side,
  });
  s.name = m.name || '';
  return s;
}

function loadSingleMesh(url, manager) {
  const ext = url.split('?')[0].split('.').pop().toLowerCase();
  if (ext === 'obj' || ext === 'dae') manager.setURLModifier((u) => u.replace(/ /g, '%20'));
  return new Promise((resolve, reject) => {
    if (ext === 'stl') new STLLoader(manager).load(url, (g) => resolve(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xb8bec6 }))), undefined, reject);
    else if (ext === 'dae') new ColladaLoader(manager).load(url, (d) => resolve(d.scene), undefined, reject);
    else if (ext === 'glb' || ext === 'gltf') new GLTFLoader(manager).load(url, (g) => resolve(g.scene), undefined, reject);
    else if (ext === 'obj') new OBJLoader(manager).load(url, resolve, undefined, reject);
    else reject(new Error(`지원하지 않는 형식: ${ext}`));
  });
}

// xacro(매크로가 들어간 로봇 정의 파일)를 브라우저에서 풀어 일반 URDF 문자열로 만든다.
let xacroModule = null;
async function expandXacro(item) {
  xacroModule ??= await import('https://cdn.jsdelivr.net/npm/xacro-parser@0.3.11/+esm');
  const loader = new xacroModule.XacroLoader();
  loader.rospackCommands = { find: (pkg) => (item.pkgBase ? `${item.pkgBase}/${pkg}` : item.packages[pkg] || pkg) };
  loader.arguments = item.xacroArgs || {};
  return new Promise((resolve, reject) => {
    loader.load(item.urdf, (xml) => resolve(new XMLSerializer().serializeToString(xml)), (err) => reject(err instanceof Error ? err : new Error(String(err))));
  });
}

async function loadItem(item) {
  const token = ++loadToken;
  const maker = MAKERS[item.maker];
  selectedId = item.id;
  $('empty').hidden = true;
  $('title').textContent = `${maker.name} ${item.model}`;
  $('subtitle').textContent = item.desc || '';
  $('exportGlb').disabled = true;
  $('joints').innerHTML = '<p class="note" style="margin:0">모델을 불러오면 표시됩니다.</p>';
  if (current) { scene.remove(current.root); current = null; }
  renderList();

  if (item.access === 'link') {
    setStatus('');
    $('title').textContent = '';
    $('subtitle').textContent = '';
    showLink(item);
    return;
  }
  $('linkpane').hidden = true;
  setStatus('설비 정의 파일 불러오는 중…');

  const manager = new THREE.LoadingManager();
  let failed = 0;
  manager.onProgress = (_u, done, total) => { if (token === loadToken) setStatus(`부품 메시 불러오는 중… ${done}/${total}`); };
  manager.onError = () => { failed++; };

  const root = new THREE.Group();
  root.name = `${maker.name} ${item.model}`;
  let robot = null;

  try {
    if (item.mesh) {
      const obj = await loadSingleMesh(item.mesh, manager);
      const ext = item.mesh.split('.').pop().toLowerCase();
      if (ext === 'obj') obj.rotation.x = 0;
      if (item.zUp ?? (ext === 'stl')) obj.rotation.x = -Math.PI / 2;
      root.add(obj);
      let scale = item.meshScale;
      if (!scale) {
        const s = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
        scale = Math.max(s.x, s.y, s.z) > 20 ? 0.001 : 1; // mm 단위로 보이면 m로 환산
      }
      root.scale.setScalar(scale);
    } else {
      let text;
      if (item.xacro) {
        text = await expandXacro(item);
      } else {
        const res = await fetch(item.urdf);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        text = await res.text();
      }
      if (token !== loadToken) return;
      if (item.xacroLite) {
        // HD현대 파일은 xacro지만 치환 두 가지만 쓰므로 직접 풀어준다.
        text = text
          .replace(/file:\/\/\$\(find hdr_description\)/g, 'package://hdr_description')
          .replace(/\$\{mesh_scale\}/g, '0.001');
      }
      for (const [pat, rep] of item.rewrites || []) text = text.replace(new RegExp(pat, 'g'), rep);
      const loader = new URDFLoader(manager);
      const defMesh = loader.defaultMeshLoader.bind(loader);
      loader.loadMeshCb = (path, mgr, done) => {
        if (/\.obj$/i.test(path)) new OBJLoader(mgr).load(path, (o) => done(o), undefined, (e) => done(null, e));
        else if (/\.(glb|gltf)$/i.test(path)) new GLTFLoader(mgr).load(path, (g) => done(g.scene), undefined, (e) => done(null, e));
        else defMesh(path, mgr, done);
      };
      loader.packages = item.pkgBase ? (pkg) => `${item.pkgBase}/${pkg}` : item.packages;
      loader.workingPath = item.workingPath || '';
      robot = loader.parse(text);
      robot.rotation.x = -Math.PI / 2; // ROS Z-up → glTF Y-up
      root.add(robot);
      await new Promise((resolve) => { manager.onLoad = resolve; setTimeout(resolve, 60000); });
    }
  } catch (e) {
    if (token === loadToken) setStatus(`불러오기 실패: ${e.message || e}`);
    return;
  }
  if (token !== loadToken) return;

  let tris = 0, meshes = 0, textures = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    meshes++;
    o.material = Array.isArray(o.material) ? o.material.map(toStandard) : toStandard(o.material);
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    textures += mats.filter((m) => m.map).length;
    const g = o.geometry;
    tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });

  if (!meshes) { setStatus('불러오기 실패: 메시를 가져오지 못했습니다.'); return; }

  // 바닥에 올려놓기
  const box = new THREE.Box3().setFromObject(root);
  root.position.y -= box.min.y;

  scene.add(root);
  current = { item, root, robot };
  frame(root);
  if (robot) buildJoints(robot);
  else $('joints').innerHTML = '<p class="note" style="margin:0">단일 메시 모델입니다 (관절 없음).</p>';
  renderInfo(item, { tris: Math.round(tris), meshes, textures });
  $('exportGlb').disabled = false;
  setStatus(failed ? `완료 (메시 ${failed}개 불러오기 실패)` : '');
}

function frame(obj) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const r = Math.max(size.x, size.y, size.z) || 1;
  controls.target.copy(center);
  camera.position.copy(center).add(new THREE.Vector3(1, 0.6, 1).normalize().multiplyScalar(r * 2.1));
  camera.near = r / 100; camera.far = r * 100;
  camera.updateProjectionMatrix();
}

function sourceHtml(item) {
  if (item.page) return `<a href="${esc(item.page)}" target="_blank" rel="noopener">${esc(item.pageLabel || item.page)}</a>`;
  const repo = `<a href="https://github.com/${esc(item.repo)}" target="_blank" rel="noopener">${esc(item.repo)}</a>`;
  const kind = item.official ? '제조사 공식 저장소' : '커뮤니티 저장소';
  return item.origin ? `${repo}<br><span style="color:var(--muted)">원본: ${esc(item.origin)} · ${kind}</span>` : `${repo}<br><span style="color:var(--muted)">${kind}</span>`;
}

function renderInfo(item, s) {
  const m = MAKERS[item.maker];
  const size = new THREE.Box3().setFromObject(current.root).getSize(new THREE.Vector3());
  const mm = (v) => Math.round(v * 1000).toLocaleString();
  $('info').innerHTML = `
    <dt>제조사</dt><dd>${esc(m.name)}${m.country ? ` <span style="color:var(--muted)">(${COUNTRY[m.country] || m.country})</span>` : ''}</dd>
    <dt>모델</dt><dd>${esc(item.model)}</dd>
    <dt>분류</dt><dd>${CATEGORIES[item.category] || ''}</dd>
    <dt>설명</dt><dd>${esc(item.desc)}</dd>
    <dt>크기</dt><dd>${mm(size.x)} × ${mm(size.z)} × ${mm(size.y)} mm<br><span style="color:var(--muted)">W×D×H, 현재 자세</span></dd>
    <dt>메시</dt><dd>부품 ${s.meshes}개 · 삼각형 ${s.tris.toLocaleString()}개</dd>
    <dt>재질</dt><dd>${s.textures ? `이미지 텍스처 ${s.textures}개` : '색상 재질 (이미지 텍스처 없음)'}</dd>
    <dt>출처</dt><dd>${sourceHtml(item)}</dd>
    <dt>라이선스</dt><dd>${esc(item.license)}${licenseBadges(item.license)}</dd>`;
}

function showLink(item) {
  const m = MAKERS[item.maker];
  const login = item.login === true ? '로그인(회원가입) 필요' : item.login === false ? '로그인 없이 가능' : '로그인 여부 미확인';
  $('linkcard').innerHTML = `
    <p style="margin:0;color:var(--link);font-weight:700;font-size:11px">다운로드 링크 · ${CATEGORIES[item.category] || ''}</p>
    <h3>${esc(item.model)}</h3>
    <p>${esc(item.desc)}</p>
    <p>형식: ${esc(item.formats.join(', ') || '미확인')} · ${login}</p>
    ${item.note ? `<p>${esc(item.note)}</p>` : ''}
    <a class="primary" href="${esc(item.url)}" target="_blank" rel="noopener">사이트 열기 ↗</a>
    <p style="font-size:12px">이 자료는 해당 사이트에서 직접 내려받아야 하며, 이 화면에서 바로 볼 수는 없습니다. 이용 조건은 사이트의 약관을 따릅니다.</p>`;
  $('linkpane').hidden = false;
  $('info').innerHTML = `
    <dt>제공처</dt><dd>${esc(m.name)}${m.country ? ` <span style="color:var(--muted)">(${COUNTRY[m.country] || m.country})</span>` : ''}</dd>
    <dt>분류</dt><dd>${CATEGORIES[item.category] || ''}</dd>
    <dt>형식</dt><dd>${esc(item.formats.join(', ') || '미확인')}</dd>
    <dt>접근</dt><dd>${login}</dd>
    <dt>주소</dt><dd><a href="${esc(item.url)}" target="_blank" rel="noopener">${esc(item.url)}</a></dd>`;
}

function buildJoints(robot) {
  const wrap = $('joints');
  wrap.innerHTML = '';
  const joints = Object.values(robot.joints).filter((j) => ['revolute', 'continuous', 'prismatic'].includes(j.jointType));
  if (!joints.length) { wrap.innerHTML = '<p class="note" style="margin:0">움직이는 관절이 없습니다.</p>'; return; }
  for (const j of joints.slice(0, 30)) {
    const lim = j.jointType === 'continuous' || !(j.limit.upper > j.limit.lower)
      ? [-Math.PI, Math.PI] : [j.limit.lower, j.limit.upper];
    const start = Math.min(Math.max(0, lim[0]), lim[1]);
    const row = document.createElement('div');
    row.className = 'joint';
    const deg = j.jointType !== 'prismatic';
    const fmt = (v) => (deg ? `${Math.round(THREE.MathUtils.radToDeg(v))}°` : v.toFixed(2));
    row.innerHTML = `<label title="${esc(j.name)}">${esc(j.name)}</label><input type="range" min="${lim[0]}" max="${lim[1]}" step="0.001" value="${start}"><output>${fmt(start)}</output>`;
    const out = row.querySelector('output');
    row.querySelector('input').addEventListener('input', (e) => {
      const v = +e.target.value;
      robot.setJointValue(j.name, v);
      out.textContent = fmt(v);
    });
    wrap.appendChild(row);
  }
}

// ---------- GLB 내보내기 ----------
$('exportGlb').addEventListener('click', () => {
  if (!current) return;
  const { item, root } = current;
  setStatus('GLB 만드는 중…');
  root.updateMatrixWorld(true);
  new GLTFExporter().parse(root, (buf) => {
    const blob = new Blob([buf], { type: 'model/gltf-binary' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${item.id}.glb`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    $('exportNote').textContent = `${a.download} · ${(blob.size / 1048576).toFixed(1)} MB 저장됨`;
    setStatus('');
  }, (err) => setStatus(`내보내기 실패: ${err.message || err}`), { binary: true });
});

// ---------- 검색·필터 ----------
const norm = (s) => String(s).toLowerCase().replace(/[\s\-_./()]/g, '');
const INDEX = CATALOG.map((item) => {
  const m = MAKERS[item.maker];
  return {
    item,
    model: norm(item.model),
    hay: [item.model, m.name, ...m.aliases, CATEGORIES[item.category], item.desc, ...(item.keywords || []), COUNTRY[m.country] || ''].map(norm).join('|'),
  };
});

function filtered() {
  const tokens = filter.q.split(/\s+/).map(norm).filter(Boolean);
  const out = [];
  for (const e of INDEX) {
    const it = e.item;
    if (filter.cat !== 'all' && it.category !== filter.cat) continue;
    if (filter.maker !== 'all' && it.maker !== filter.maker) continue;
    if (filter.access !== 'all' && it.access !== filter.access) continue;
    let score = 0, ok = true;
    for (const t of tokens) {
      if (e.model === t) score += 10;
      else if (e.model.includes(t)) score += 5;
      else if (e.hay.includes(t)) score += 1;
      else { ok = false; break; }
    }
    if (ok) out.push({ item: it, score });
  }
  if (tokens.length) out.sort((a, b) => b.score - a.score);
  return out.map((r) => r.item);
}

function renderList() {
  const items = filtered();
  const list = $('list');
  list.innerHTML = '';
  const nView = items.filter((i) => i.access === 'view').length;
  $('resultbar').textContent = `${items.length.toLocaleString()}건 · 바로 보기 ${nView} · 링크 ${items.length - nView}`;
  if (!items.length) {
    list.innerHTML = '<p class="note" style="padding:8px 10px">조건에 맞는 설비가 없습니다. 공개된 3D 자료가 없는 설비일 수 있습니다.</p>';
    return;
  }
  const grouped = !filter.q.trim();
  let lastMaker = null;
  for (const item of items.slice(0, listLimit)) {
    const m = MAKERS[item.maker];
    if (grouped && item.maker !== lastMaker) {
      lastMaker = item.maker;
      const head = document.createElement('div');
      head.className = 'grouphead';
      head.textContent = m.name;
      list.appendChild(head);
    }
    const btn = document.createElement('button');
    btn.className = 'item' + (selectedId === item.id ? ' sel' : '');
    btn.innerHTML = `<b>${grouped ? '' : esc(m.name) + ' '}${esc(item.model)}</b><i class="tag ${item.access}" style="font-style:normal">${item.access === 'view' ? '3D' : '링크'}</i><span>${item.access === 'view' ? listLic(item.license) : ''}${CATEGORIES[item.category] || ''}${item.desc ? ' · ' + esc(item.desc) : ''}</span>`;
    btn.onclick = () => loadItem(item);
    list.appendChild(btn);
  }
  if (items.length > listLimit) {
    const more = document.createElement('button');
    more.className = 'more';
    more.textContent = `더 보기 (${items.length - listLimit}건 남음)`;
    more.onclick = () => { listLimit += 300; renderList(); };
    list.appendChild(more);
  }
}

function fillSelect(el, allLabel, entries) {
  el.innerHTML = `<option value="all">${allLabel}</option>` + entries.map(([v, label, n]) => `<option value="${v}">${esc(label)} (${n})</option>`).join('');
}
const count = (key) => CATALOG.reduce((acc, i) => { acc[i[key]] = (acc[i[key]] || 0) + 1; return acc; }, {});
const catCount = count('category'), makerCount = count('maker');
fillSelect($('fCat'), '모든 분류', Object.entries(CATEGORIES).filter(([k]) => catCount[k]).map(([k, v]) => [k, v, catCount[k]]));
fillSelect($('fMaker'), '모든 제조사', Object.keys(makerCount).sort((a, b) => MAKERS[a].name.localeCompare(MAKERS[b].name, 'ko')).map((k) => [k, MAKERS[k].name, makerCount[k]]));

const refresh = () => { listLimit = 150; renderList(); };
$('q').addEventListener('input', (e) => { filter.q = e.target.value; refresh(); });
$('q').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const first = filtered()[0];
  if (first) loadItem(first);
});
$('fCat').addEventListener('change', (e) => { filter.cat = e.target.value; refresh(); });
$('fMaker').addEventListener('change', (e) => { filter.maker = e.target.value; refresh(); });
$('fAccess').addEventListener('click', (e) => {
  const v = e.target.dataset.v;
  if (!v) return;
  filter.access = v;
  for (const b of $('fAccess').children) b.classList.toggle('on', b.dataset.v === v);
  refresh();
});

const nView = CATALOG.filter((i) => i.access === 'view').length;
$('summary').textContent = `바로 보는 3D 모델 ${nView}종 · 다운로드 링크 ${CATALOG.length - nView}건 · 제조사 ${Object.keys(makerCount).length}곳`;
renderList();

// 점검용: 콘솔에서 __lib.smoke(필터)로 여러 모델을 차례로 불러와 결과를 __lib.results에 모은다.
window.__lib = { licenseFlags,
  CATALOG, loadItem, results: [], running: false,
  async smoke(pred) {
    this.results = []; this.running = true;
    for (const item of CATALOG.filter((i) => i.access === 'view' && pred(i))) {
      await loadItem(item);
      const ok = current?.item.id === item.id;
      const size = ok ? new THREE.Box3().setFromObject(current.root).getSize(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)).join('x') : '';
      this.results.push(`${ok ? 'OK ' : 'FAIL'} ${MAKERS[item.maker].name} ${item.model} ${size} ${$('status').textContent}`);
    }
    this.running = false;
  },
};

// 목록 줄에 붙는 작은 라이선스 표시
function listLic(license) {
  const f = licenseFlags(license);
  const v = f.commercial === 'yes' && f.modify !== 'yes' ? (f.modify === 'no' ? 'cond' : f.modify) : f.commercial;
  const text = f.commercial === 'yes' && f.modify === 'yes' ? '상업·변형 가능'
    : f.commercial === 'yes' && f.modify === 'no' ? '상업 가능·변형 불가'
    : f.commercial === 'no' ? '비상업 전용'
    : f.commercial === 'unknown' ? '라이선스 확인 필요' : '조건부';
  return `<em class="lic ${v}" style="font-style:normal;margin-right:6px" title="${f.note}">${text}</em>`;
}
