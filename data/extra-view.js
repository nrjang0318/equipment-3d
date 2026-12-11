// 조사로 확인된 바로 보기 모델 (GitHub 저장소의 URDF/메시를 실행 시점에 직접 로드)
// 필드: maker, makerKey, country, category, model, desc, keywords, repo, branch, urdf | mesh, pkg{패키지명: 저장소 내 경로}, rewrites[[정규식, 치환]], license, official

// ---------- 한국 ----------
const indy = (file, model, desc) => ({
  maker: '뉴로메카', makerKey: 'neuromeka', country: 'KR', category: 'cobot', model, desc, keywords: ['neuromeka', 'indy', '인디', file],
  repo: 'neuromeka-robotics/indy-ros2', branch: 'jazzy-indyDCP3', urdf: `indy_description/urdf_files/${file}.urdf`,
  pkg: { indy_description: 'indy_description' },
  rewrites: [['file://[^"]*/indy_description/', 'package://indy_description/']],
  license: '저장소 루트에 라이선스 파일 없음 (package.xml에는 BSD-3-Clause 표기)', official: true,
});
const tesollo = (dir, file, model) => ({
  maker: '테솔로', makerKey: 'tesollo', country: 'KR', category: 'gripper', model, desc: '다관절 로봇 핸드·그리퍼', keywords: ['tesollo', 'delto', '델토', '로봇핸드', file],
  repo: 'tesollodelto/tesollo_model', branch: 'main', urdf: `${dir}/${file}.urdf`, pkg: { meshes: `${dir}/meshes` },
  license: 'BSD-3-Clause', official: true,
});
const rby1 = (file, model) => ({
  maker: '레인보우로보틱스', makerKey: 'rainbow', country: 'KR', category: 'humanoid', model, desc: '바퀴형 양팔 휴머노이드', keywords: ['rby1', '양팔', 'humanoid'],
  repo: 'RainbowRobotics/rby1-ros2', branch: 'main', urdf: `rby1_description/urdf/${file}.urdf`, pkg: { rby1_description: 'rby1_description' },
  license: '저장소 루트에 라이선스 파일 없음 (package.xml에는 Apache-2.0 표기)', official: true,
});
const omy = (dir, model, desc) => ({
  maker: '로보티즈', makerKey: 'robotis', country: 'KR', category: 'cobot', model, desc, keywords: ['robotis', '로보티즈', 'open manipulator', dir],
  repo: 'ROBOTIS-GIT/open_manipulator', branch: 'main', urdf: `open_manipulator_description/urdf/${dir}/${dir}.urdf`,
  pkg: { open_manipulator_description: 'open_manipulator_description' }, license: 'Apache-2.0', official: true,
});

const KR = [
  indy('indy7', 'Indy7', '가반하중 7kg'), indy('indy7_v3', 'Indy7 v3', '가반하중 7kg'),
  indy('indy12', 'Indy12', '가반하중 12kg'), indy('indy12_v3', 'Indy12 v3', '가반하중 12kg'),
  indy('indyrp2', 'IndyRP2', '7축 협동로봇'), indy('icon3', 'ICON3', '소형 협동로봇'), indy('icon7l', 'ICON7L', '협동로봇'),
  indy('nuri3s', 'NURI3S', '협동로봇'), indy('nuri5s', 'NURI5S', '협동로봇'), indy('nuri7c', 'NURI7C', '협동로봇'),
  indy('nuri12c', 'NURI12C', '협동로봇'), indy('nuri20c', 'NURI20C', '협동로봇'), indy('nuri30', 'NURI30', '고가반 협동로봇'),
  indy('nuri50', 'NURI50', '고가반 협동로봇'), indy('opti3', 'OPTi3', '협동로봇'), indy('opti5', 'OPTi5', '협동로봇'),
  tesollo('dg1fm', 'dg1fm', 'DG-1F-M'), tesollo('dg2fm', 'dg2fm_force_v2', 'DG-2F-M'), tesollo('dg3fm', 'dg3f_m', 'DG-3F-M'),
  tesollo('dg4f', 'dg4f', 'DG-4F'), tesollo('dg5f', 'dg5f_right', 'DG-5F (오른손)'), tesollo('dg5f', 'dg5f_left', 'DG-5F (왼손)'),
  tesollo('dg5fs', 'dg5fs_right', 'DG-5F-S (오른손)'),
  {
    maker: '원익로보틱스', makerKey: 'wonik', country: 'KR', category: 'gripper', model: 'Allegro Hand V5 (오른손)', desc: '4지 로봇 핸드', keywords: ['allegro', '알레그로', '로봇핸드', 'wonik'],
    repo: 'Wonikrobotics-git/allegro_hand_ros2_v5', branch: 'master-4finger', urdf: 'src/allegro_hand_controllers/urdf/allegro_hand_description_right_B.urdf',
    pkg: { allegro_hand_controllers: 'src/allegro_hand_controllers' }, license: 'BSD-2-Clause', official: true,
  },
  {
    maker: '원익로보틱스', makerKey: 'wonik', country: 'KR', category: 'gripper', model: 'Allegro Hand V5 (왼손)', desc: '4지 로봇 핸드', keywords: ['allegro', '알레그로', '로봇핸드', 'wonik'],
    repo: 'Wonikrobotics-git/allegro_hand_ros2_v5', branch: 'master-4finger', urdf: 'src/allegro_hand_controllers/urdf/allegro_hand_description_left_B.urdf',
    pkg: { allegro_hand_controllers: 'src/allegro_hand_controllers' }, license: 'BSD-2-Clause', official: true,
  },
  rby1('rby1a/model_v1_2', 'RB-Y1 A v1.2'), rby1('rby1m/model_v1_3', 'RB-Y1 M v1.3 (메카넘 휠)'),
  omy('omy_3m', 'OMY-3M', '6축 매니퓰레이터'), omy('omy_f3m', 'OMY-F3M', '6축 매니퓰레이터 + RH-P12-RN 그리퍼'),
  {
    maker: 'LG전자', makerKey: 'lg', country: 'KR', category: 'mobile', model: 'CLOi Porter', desc: '물류 배송 로봇 (AMR)', keywords: ['lg', '엘지', 'cloi', '클로이', '포터', 'amr'],
    repo: 'lge-ros2/sample_resources', branch: 'main', mesh: 'models/CLOi_porter/meshes/CLOi_porter.obj',
    license: 'CC-BY-ND-4.0 (변경 금지 조건 — 변환·수정 배포 전 확인 필요)', official: true, zUp: true,
  },
];

// ---------- 일본 ----------
const melfa = (id, model, category, desc) => ({
  maker: '미쓰비시전기 (MELFA)', makerKey: 'mitsubishi', country: 'JP', category, model, desc, keywords: ['mitsubishi', '미쓰비시', 'melfa', id],
  repo: 'MitsubishiElectric/melfa_ros2_driver', branch: 'humble', urdf: `melfa_description/urdf/${id}/${id}.urdf`,
  pkg: { melfa_description: 'melfa_description' }, license: 'Apache-2.0', official: true,
});
const tm = (id, model, desc) => ({
  maker: 'Omron / Techman', makerKey: 'omrontm', country: 'TW', category: 'cobot', model, desc, keywords: ['omron', '오므론', 'techman', '테크맨', 'tm', id],
  repo: 'TechmanRobotInc/tmr_ros2', branch: 'humble', urdf: `tm_description/urdf/${id}-nominal.urdf`,
  pkg: { tm_description: 'tm_description' }, license: 'BSD-3-Clause', official: true,
});
const motoman = (pkg, id, model, desc) => ({
  maker: 'Yaskawa (Motoman)', makerKey: 'yaskawa', country: 'JP', category: 'industrial', model, desc, keywords: ['yaskawa', '야스카와', 'motoman', '모토맨', id],
  repo: 'Daniella1/urdf_files_dataset', branch: 'main', urdf: `urdf_files/ros-industrial/motoman/${pkg}/urdf/${id}.urdf`,
  pkg: { [pkg]: `urdf_files/ros-industrial/motoman/${pkg}` },
  rewrites: [['package://(visual|collision)/', `package://${pkg}/meshes/${id}/$1/`]],
  origin: 'ros-industrial/motoman', license: 'BSD-3-Clause', official: false,
});
const omronLd = (id, model, desc) => ({
  maker: 'Omron', makerKey: 'omron', country: 'JP', category: 'mobile', model, desc, keywords: ['omron', '오므론', 'ld', 'amr', id],
  repo: 'OmronAPAC/Omron_AMR_ROS2', branch: 'master', urdf: `src/amr_visualisation/urdf/${id}.urdf`,
  pkg: { amr_visualisation: 'src/amr_visualisation' }, license: 'BSD-3-Clause', official: true,
});

const JP = [
  melfa('rv2fr', 'RV-2FR', 'industrial', '소형 6축 로봇'), melfa('rv4fr', 'RV-4FR', 'industrial', '6축 로봇 (4kg)'),
  melfa('rv4frl', 'RV-4FRL', 'industrial', '6축 로봇 (4kg, 롱암)'), melfa('rv7frl', 'RV-7FRL', 'industrial', '6축 로봇 (7kg, 롱암)'),
  melfa('rv13frl', 'RV-13FRL', 'industrial', '6축 로봇 (13kg, 롱암)'), melfa('rv80fr', 'RV-80FR', 'industrial', '6축 로봇 (80kg)'),
  melfa('rv8crl', 'RV-8CRL', 'industrial', '6축 로봇 (8kg)'), melfa('rv5as', 'RV-5AS ASSISTA', 'cobot', '협동로봇 (5kg)'),
  melfa('rh6frh5520', 'RH-6FRH5520', 'industrial', '스카라 로봇'), melfa('rh6crh6020', 'RH-6CRH6020', 'industrial', '스카라 로봇'),
  tm('tm5-700', 'TM5-700', '가반하중 6kg · 리치 0.7m'), tm('tm5-900', 'TM5-900', '가반하중 4kg · 리치 0.9m'),
  tm('tm12', 'TM12', '가반하중 12kg · 리치 1.3m'), tm('tm14', 'TM14', '가반하중 14kg · 리치 1.1m'),
  tm('tm16', 'TM16', '가반하중 16kg'), tm('tm20', 'TM20', '가반하중 20kg'),
  omronLd('LD250', 'LD-250', '자율주행 물류 로봇 (250kg)'),
  motoman('motoman_mh5_support', 'mh5', 'MH5', '소형 6축 로봇 (5kg)'), motoman('motoman_sia10d_support', 'sia10d', 'SIA10D', '7축 로봇 (10kg)'),
  motoman('motoman_sia10f_support', 'sia10f', 'SIA10F', '7축 로봇 (10kg)'), motoman('motoman_sia20d_support', 'sia20d', 'SIA20D', '7축 로봇 (20kg)'),
  motoman('motoman_sia5d_support', 'sia5d', 'SIA5D', '7축 로봇 (5kg)'),
  {
    maker: 'Denso Wave', makerKey: 'denso', country: 'JP', category: 'industrial', model: 'VS060', desc: '소형 6축 로봇', keywords: ['denso', '덴소', 'vs060'],
    repo: 'DENSORobot/denso_robot_ros', branch: 'master', urdf: 'denso_robot_descriptions/vs060_description/vs060.urdf',
    pkg: { denso_robot_descriptions: 'denso_robot_descriptions' }, license: 'MIT', official: true,
  },
  {
    maker: 'Kawasaki', makerKey: 'kawasaki', country: 'JP', category: 'industrial', model: 'RS030N', desc: '6축 로봇 (30kg)', keywords: ['kawasaki', '가와사키', 'khi', 'rs030n'],
    repo: 'Kawasaki-Robotics/khi_robot', branch: 'master', urdf: 'khi_rs030n_moveit_config/config/gazebo_khi_rs030n.urdf',
    pkg: { khi_rs_description: 'khi_rs_description' }, license: 'BSD-3-Clause', official: true,
  },
];

// ---------- 제조사 공식 xacro 저장소 (브라우저에서 풀어서 로드) ----------
const fanucOfficial = (family, file, model, category = 'industrial') => ({
  maker: 'FANUC', makerKey: 'fanuc', country: 'JP', category, model, desc: category === 'cobot' ? '협동로봇 · 제조사 공식 모델' : '6축 로봇 · 제조사 공식 모델', keywords: ['화낙', file],
  repo: 'FANUC-CORPORATION/fanuc_description', branch: 'main', urdf: `fanuc_${family}_description/robot/${file}.urdf.xacro`,
  xacro: true, pkgRoot: '', license: 'Apache-2.0', official: true,
});
const yaskawaOfficial = (pkg, file, model, desc, category = 'industrial') => ({
  maker: 'Yaskawa (Motoman)', makerKey: 'yaskawa', country: 'JP', category, model, desc: `${desc} · 제조사 공식 모델`, keywords: ['yaskawa', '야스카와', 'motoman', '모토맨', file],
  repo: 'Yaskawa-Global/motoman_ros2_support_packages', branch: 'main', urdf: `motoman_${pkg}_support/urdf/${file}.xacro`,
  xacro: true, pkgRoot: '', license: 'BSD-3-Clause', official: true,
});
const khi = (file, model, desc) => ({
  maker: 'Kawasaki', makerKey: 'kawasaki', country: 'JP', category: 'industrial', model, desc, keywords: ['kawasaki', '가와사키', 'khi', file],
  repo: 'Kawasaki-Robotics/khi_robot', branch: 'master', urdf: `khi_rs_description/urdf/${file}.urdf.xacro`,
  xacro: true, pkgRoot: '', license: 'BSD-3-Clause', official: true,
});
const epson = (id, desc) => ({
  maker: 'Epson', makerKey: 'epson', country: 'JP', category: 'industrial', model: id, desc, keywords: ['epson', '엡손', desc.includes('스카라') ? 'scara' : '6axis'],
  repo: 'Epson-Robots/epson-robot-ros2', branch: 'main', urdf: `epson_robot_description/models/${id}/urdf/epson_robot.urdf.xacro`,
  xacro: true, xacroArgs: { rb_model: id }, pkgRoot: '', license: 'Apache-2.0', official: true,
});

const XACRO = [
  fanucOfficial('crx', 'crx3ia', 'CRX-3iA', 'cobot'), fanucOfficial('crx', 'crx5ia', 'CRX-5iA', 'cobot'), fanucOfficial('crx', 'crx10ia', 'CRX-10iA', 'cobot'),
  fanucOfficial('crx', 'crx10ia_l', 'CRX-10iA/L', 'cobot'), fanucOfficial('crx', 'crx20ia_l', 'CRX-20iA/L', 'cobot'), fanucOfficial('crx', 'crx30ia', 'CRX-30iA', 'cobot'),
  fanucOfficial('cr', 'cr_50f_16b', 'CR-50F/16B', 'cobot'), fanucOfficial('lrmate', 'lrmate200id', 'LR Mate 200iD'), fanucOfficial('lrmate', 'lrmate200id7l', 'LR Mate 200iD/7L'),
  fanucOfficial('lrmate', 'er4ia', 'ER-4iA'), fanucOfficial('m10', 'm10_12_14d', 'M-10 12/14D'), fanucOfficial('m20', 'm20_25_18d', 'M-20 25/18D'),
  fanucOfficial('m710', 'm710ic_50', 'M-710iC/50'), fanucOfficial('m710', 'm710ic_70', 'M-710iC/70'), fanucOfficial('m710', 'm710id_70', 'M-710iD/70'),
  fanucOfficial('m800', 'm800_60_20b', 'M-800/60/20B'), fanucOfficial('m810', 'm810_270_27b', 'M-810/270/27B'), fanucOfficial('paint', 'p350ia_45_lh', 'P-350iA/45 (도장)'),
  fanucOfficial('r1000ia', 'r1000ia_80f', 'R-1000iA/80F'), fanucOfficial('r1000ia', 'r1000ia_130f', 'R-1000iA/130F'), fanucOfficial('r2000', 'r2000ic_165f', 'R-2000iC/165F'),
  fanucOfficial('r2000', 'r2000ic_210f', 'R-2000iC/210F'), fanucOfficial('r2000', 'r2000ic_270f', 'R-2000iC/270F'), fanucOfficial('r2000', 'r2000id_210fh', 'R-2000iD/210FH'),
  fanucOfficial('r2000', 'r2000_210f_31e', 'R-2000 210F/31E'),

  yaskawaOfficial('gp4', 'gp4', 'GP4', '6축 로봇 (4kg)'), yaskawaOfficial('gp7', 'gp7', 'GP7', '6축 로봇 (7kg)'), yaskawaOfficial('gp8', 'gp8', 'GP8', '6축 로봇 (8kg)'),
  yaskawaOfficial('gp12', 'gp12', 'GP12', '6축 로봇 (12kg)'), yaskawaOfficial('gp25', 'gp25', 'GP25', '6축 로봇 (25kg)'), yaskawaOfficial('gp35l', 'gp35l', 'GP35L', '6축 로봇 (35kg)'),
  yaskawaOfficial('gp50', 'gp50', 'GP50', '6축 로봇 (50kg)'), yaskawaOfficial('gp70l', 'gp70l', 'GP70L', '6축 로봇 (70kg)'), yaskawaOfficial('gp88', 'gp88', 'GP88', '6축 로봇 (88kg)'),
  yaskawaOfficial('gp110', 'gp110', 'GP110', '6축 로봇 (110kg)'), yaskawaOfficial('gp165r', 'gp165r', 'GP165R', '선반 장착형 로봇 (165kg)'), yaskawaOfficial('gp180', 'gp180', 'GP180', '6축 로봇 (180kg)'),
  yaskawaOfficial('gp200r', 'gp200r', 'GP200R', '선반 장착형 로봇 (200kg)'), yaskawaOfficial('gp215', 'gp215', 'GP215', '6축 로봇 (215kg)'), yaskawaOfficial('gp225', 'gp225', 'GP225', '6축 로봇 (225kg)'),
  yaskawaOfficial('gp250', 'gp250', 'GP250', '6축 로봇 (250kg)'), yaskawaOfficial('hc10', 'hc10', 'HC10', '협동로봇 (10kg)', 'cobot'), yaskawaOfficial('hc10', 'hc10dt', 'HC10DT', '협동로봇 (10kg)', 'cobot'),
  yaskawaOfficial('hc20', 'hc20dt', 'HC20DT', '협동로봇 (20kg)', 'cobot'), yaskawaOfficial('hc20', 'hc30pl', 'HC30PL', '팔레타이징 협동로봇 (30kg)', 'cobot'),
  yaskawaOfficial('ar2010', 'ar2010', 'AR2010', '아크용접 로봇'), yaskawaOfficial('mpx1950', 'mpx1950', 'MPX1950', '도장 로봇'), yaskawaOfficial('motomini', 'motomini', 'MotoMINI', '초소형 6축 로봇'),
  yaskawaOfficial('sda10f', 'sda10f', 'SDA10F', '양팔 로봇'),

  khi('rs007n', 'RS007N', '6축 로봇 (7kg)'), khi('rs007l', 'RS007L', '6축 로봇 (7kg, 롱암)'), khi('rs013n', 'RS013N', '6축 로봇 (13kg)'),
  khi('rs020n', 'RS020N', '6축 로봇 (20kg)'), khi('rs025n', 'RS025N', '6축 로봇 (25kg)'), khi('rs080n', 'RS080N', '6축 로봇 (80kg)'),

  epson('GX4-C251S', '스카라 로봇'), epson('GX4-C351S', '스카라 로봇'), epson('GX8-C452S', '스카라 로봇'), epson('GX8-C552S', '스카라 로봇'), epson('GX8-C652S', '스카라 로봇'),
  epson('RS4-C351S', '천장형 스카라 로봇'), epson('RS6-C552S', '천장형 스카라 로봇'), epson('C8-C901S', '6축 로봇'), epson('C8-C1401S', '6축 로봇'),
  epson('C12-C1401S', '6축 로봇'), epson('CX4-A601S', '6축 로봇'), epson('CX7-A701S', '6축 로봇'), epson('CX7-A901S', '6축 로봇'),
];

// ---------- 중국·대만·기타 ----------
const simple = (maker, makerKey, country, category, repo, branch, pkgName, pkgPath, license, kw) => (urdf, model, desc, extra = {}) => ({
  maker, makerKey, country, category, model, desc, keywords: [...kw, model], repo, branch, urdf,
  pkg: { [pkgName]: pkgPath }, license, official: true, ...extra,
});
const jaka = simple('JAKA', 'jaka', 'CN', 'cobot', 'JakaCobot/jaka_ros2', 'main', 'jaka_description', 'src/jaka_description', '저장소에 라이선스 파일 없음 (확인 필요)', ['jaka', '자카', '절카']);
const dobot = simple('Dobot', 'dobot', 'CN', 'cobot', 'Dobot-Arm/DOBOT_6Axis_ROS2_V4', 'main', 'dobot_rviz', 'dobot_rviz', 'MIT', ['dobot', '두봇', '도봇']);
const aubo = simple('AUBO', 'aubo', 'CN', 'cobot', 'AuboRobot/aubo_description', 'main', 'aubo_description', '', '저장소에 라이선스 파일 없음 (package.xml에는 BSD 표기)', ['aubo', '아우보']);
const fairino = simple('Fairino', 'fairino', 'CN', 'cobot', 'FAIR-INNOVATION/frcobot_ros2', 'main', 'fairino_description', 'fairino_description', '저장소에 라이선스 파일 없음 (확인 필요)', ['fairino', 'fr', '페어리노']);
const realman = simple('RealMan', 'realman', 'CN', 'cobot', 'RealManRobot/ros2_rm_robot', 'humble', 'rm_description', 'rm_description', 'Apache-2.0', ['realman', '리얼맨']);
const elite = simple('Elite Robots', 'elite', 'CN', 'cobot', 'Elite-Robots/ROS', 'master', 'elite_description', 'src/elite_description', '라이선스 미표기 (확인 필요)', ['elite', '엘리트']);
const flexiv = (file, model, desc, category = 'cobot') => ({
  maker: 'Flexiv', makerKey: 'flexiv', country: 'CN', category, model, desc, keywords: ['flexiv', '플렉시브', 'rizon', file],
  repo: 'flexivrobotics/flexiv_sim_assets', branch: 'main', urdf: `urdf/${file}.urdf`, license: 'Apache-2.0', official: true,
});
const agilex = (path, pkgName, pkgPath, model, desc) => ({
  maker: 'AgileX', makerKey: 'agilex', country: 'CN', category: 'mobile', model, desc, keywords: ['agilex', '애자일엑스', 'ugv', model],
  repo: 'agilexrobotics/ugv_gazebo_sim', branch: 'master', urdf: path, pkg: { [pkgName]: pkgPath }, license: '저장소에 라이선스 파일 없음 (확인 필요)', official: true,
});

const CN = [
  ...[['zu3', 'Zu 3', 3], ['zu5', 'Zu 5', 5], ['zu7', 'Zu 7', 7], ['zu12', 'Zu 12', 12], ['zu18', 'Zu 18', 18], ['zu20', 'Zu 20', 20], ['zu30', 'Zu 30', 30],
    ['pro5', 'Pro 5', 5], ['pro7', 'Pro 7', 7], ['pro12', 'Pro 12', 12], ['pro16', 'Pro 16', 16], ['pro18', 'Pro 18', 18],
    ['s5', 'S 5', 5], ['s7', 'S 7', 7], ['s12', 'S 12', 12], ['c5', 'C 5', 5], ['c7', 'C 7', 7], ['c12', 'C 12', 12], ['a5', 'A 5', 5], ['a12', 'A 12', 12], ['minicobo', 'MiniCobo', 1],
  ].map(([id, model, kg]) => jaka(`src/jaka_description/urdf/jaka_${id}.urdf`, model, `가반하중 ${kg}kg`)),
  ...[['cr3', 'CR3', 3], ['cr5', 'CR5', 5], ['cr7', 'CR7', 7], ['cr10', 'CR10', 10], ['cr12', 'CR12', 12], ['cr16', 'CR16', 16], ['cr20', 'CR20', 20],
    ['cr3af', 'CR3AF', 3], ['cr5af', 'CR5AF', 5], ['cr6al', 'CR6AL', 6], ['cr10af', 'CR10AF', 10], ['cr20af', 'CR20AF', 20], ['cr30h', 'CR30H', 30],
    ['me6', 'ME6', 6], ['nova2', 'Nova 2', 2], ['nova2s', 'Nova 2S', 2], ['nova5', 'Nova 5', 5],
  ].map(([id, model, kg]) => dobot(`dobot_rviz/urdf/${id}_robot.urdf`, model, `가반하중 ${kg}kg`)),
  {
    maker: 'Dobot', makerKey: 'dobot', country: 'CN', category: 'industrial', model: 'MG400', desc: '데스크톱 4축 로봇', keywords: ['dobot', '두봇', 'mg400'],
    repo: 'Dobot-Arm/MG400_ROS', branch: 'main', urdf: 'mg400_description/urdf/mg400_description.urdf', pkg: { mg400_description: 'mg400_description' }, license: 'MIT', official: true,
  },
  ...[['i3', 3], ['i5', 5], ['i7', 7], ['i10', 10], ['i12', 12], ['i16', 16], ['i20', 20], ['i35', 35], ['iS7', 7], ['iS20', 20],
    ['C3', 3], ['E10', 10], ['S5', 5], ['T12', 12],
  ].map(([id, kg]) => aubo(`urdf/aubo_${id}.urdf`, id, `가반하중 ${kg}kg급`)),
  ...[['fairino3_v6', 'FR3', 3], ['fairino5_v6', 'FR5', 5], ['fairino10_v6', 'FR10', 10], ['fairino16_v6', 'FR16', 16], ['fairino20_v6', 'FR20', 20], ['fairino30_v6', 'FR30', 30]]
    .map(([id, model, kg]) => fairino(`fairino_description/urdf/${id}.urdf`, model, `가반하중 ${kg}kg`)),
  ...[['rm_65', 'RM65'], ['rm_75', 'RM75'], ['rm_eco62', 'ECO62'], ['rm_eco63', 'ECO63'], ['rm_eco65', 'ECO65']]
    .map(([id, model]) => realman(`rm_description/urdf/${id}.urdf`, model, '경량 협동로봇 암')),
  ...[['ec63', 'EC63', 3], ['ec66', 'EC66', 6], ['ec612', 'EC612', 12]].map(([id, model, kg]) => elite(`src/elite_description/urdf/${id}_description.urdf`, model, `가반하중 ${kg}kg`)),
  flexiv('Rizon-4', 'Rizon 4', '7축 적응형 로봇 (4kg)'), flexiv('Rizon-4s', 'Rizon 4s', '7축 적응형 로봇 (4kg, 힘센서)'), flexiv('Rizon-10', 'Rizon 10', '7축 적응형 로봇 (10kg)'),
  flexiv('Rizon-10s', 'Rizon 10s', '7축 적응형 로봇 (10kg, 힘센서)'), flexiv('grippers/Grav', 'Grav 그리퍼', '적응형 그리퍼', 'gripper'),
  {
    maker: 'Flexiv', makerKey: 'flexiv', country: 'CN', category: 'mobile', model: 'FMR300', desc: '자율주행 물류 로봇 (AMR)', keywords: ['flexiv', 'amr'],
    repo: 'flexivrobotics/flexiv_amr_ros2', branch: 'humble', urdf: 'flexiv_amr_description/FMR300/FMR300.urdf', pkg: { flexiv_amr_description: 'flexiv_amr_description' }, license: 'Apache-2.0', official: true,
  },
  agilex('bunker/bunker_description/urdf/bunker.urdf', 'bunker_description', 'bunker/bunker_description', 'Bunker', '궤도형 이동 플랫폼'),
  agilex('hunter/hunter2_description/urdf/hunter2_base.urdf', 'hunter2_description', 'hunter/hunter2_description', 'Hunter 2', '조향식 이동 플랫폼'),
  agilex('ranger/ranger_desription/urdf/ranger_desription.urdf', 'ranger_desription', 'ranger/ranger_desription', 'Ranger', '4륜 독립조향 플랫폼'),
  {
    maker: 'Unitree', makerKey: 'unitree', country: 'CN', category: 'cobot', model: 'Z1', desc: '경량 6축 로봇 암', keywords: ['unitree', '유니트리', 'z1'],
    repo: 'unitreerobotics/unitree_ros', branch: 'master', urdf: 'robots/z1_description/xacro/z1.urdf', pkg: { z1_description: 'robots/z1_description' }, license: 'BSD-3-Clause', official: true,
  },
  {
    maker: 'Unitree', makerKey: 'unitree', country: 'CN', category: 'mobile', model: 'B2', desc: '산업용 4족 보행 로봇', keywords: ['unitree', '유니트리', 'b2', '4족'],
    repo: 'unitreerobotics/unitree_ros', branch: 'master', urdf: 'robots/b2_description/urdf/b2_description.urdf', pkg: { b2_description: 'robots/b2_description' }, license: 'BSD-3-Clause', official: true,
  },
];

// xacro 전용 저장소 (중국·대만·유럽 모바일)
const xa = (maker, makerKey, country, category, repo, branch, license, kw) => (urdf, model, desc, extra = {}) => ({
  maker, makerKey, country, category, model, desc, keywords: [...kw, model], repo, branch, urdf, xacro: true, pkgRoot: '', license, official: true, ...extra,
});
const elfin = xa("Han's Robot (Elfin)", 'hans', 'CN', 'cobot', 'huayan-robotics/elfin_robot', 'melodic', 'BSD-3-Clause', ['hans', 'elfin', '한스', 'huayan']);
const rokae = xa('Rokae', 'rokae', 'CN', 'cobot', 'RokaeRobot/rokae_ros2', 'main', 'Apache-2.0', ['rokae', '로케', 'xmate']);
const neo = (id, model, desc) => ({
  maker: 'Neobotix', makerKey: 'neobotix', country: 'DE', category: 'mobile', model, desc, keywords: ['neobotix', 'amr', id],
  repo: 'neobotix/neo_simulation2', branch: 'humble', urdf: `robots/${id}/${id}.urdf.xacro`, xacro: true, pkg: { neo_simulation2: '' }, license: 'MIT', official: true,
});
const XACRO2 = [
  elfin('elfin_description/urdf/elfin3.urdf.xacro', 'Elfin 3', '가반하중 3kg'),
  elfin('elfin_description/urdf/elfin10.urdf.xacro', 'Elfin 10', '가반하중 10kg'), elfin('elfin_description/urdf/elfin15.urdf.xacro', 'Elfin 15', '가반하중 15kg'),
  ...['CR7', 'CR12', 'CR18', 'CR20', 'CR35', 'ER3', 'ER7', 'Pro3', 'Pro7', 'SR3', 'SR4', 'SR5'].map((m) => rokae(`rokae_description/urdf/xMate${m}.urdf.xacro`, `xMate ${m}`, '협동로봇')),
  neo('mp_400', 'MP-400', '자율주행 물류 로봇'), neo('mp_500', 'MP-500', '자율주행 물류 로봇'), neo('mpo_500', 'MPO-500', '전방향 물류 로봇'), neo('mpo_700', 'MPO-700', '전방향 물류 로봇'),
];

// ---------- 유럽·북미 ----------
const kuka = (pkg, list, category = 'industrial', descFn = (kg) => `6축 로봇 (${kg}kg)`) => list.map(([file, model, kg]) => ({
  maker: 'KUKA', makerKey: 'kuka', country: 'DE', category, model, desc: `${descFn(kg)} · 제조사 공식 모델`, keywords: ['쿠카', pkg, file],
  repo: 'kroshu/kuka_robot_descriptions', branch: 'master', urdf: `kuka_${pkg}_support/urdf/${file}.urdf.xacro`,
  xacro: true, pkgRoot: '', license: 'Apache-2.0', official: true,
}));
const comau = (dir, model, desc) => ({
  maker: 'Comau', makerKey: 'comau', country: 'IT', category: 'industrial', model, desc, keywords: ['comau', '코마우', dir],
  repo: 'Comau/COMAU-ROS2-DRIVER', branch: 'main', urdf: `comau_ros2_client/comau_description/${dir}_description/robots/${dir}_robot.urdf.xacro`,
  xacro: true, pkgRoot: 'comau_ros2_client/comau_description', license: 'MIT', official: true,
});
const onrobot = (id, model, desc) => ({
  maker: 'OnRobot', makerKey: 'onrobot', country: 'DK', category: 'gripper', model, desc: `${desc} · 제조사 공식 모델`, keywords: ['온로봇', id],
  repo: 'OnRobot/onrobot-ros2', branch: 'main', urdf: `onrobot_${id}/urdf/onrobot_${id}.urdf`, pkgRoot: '', license: 'BSD-3-Clause', official: true,
});
const robotiqOfficial = (file, model, desc) => ({
  maker: 'Robotiq', makerKey: 'robotiq', country: 'CA', category: 'gripper', model, desc: `${desc} · 제조사 공식 모델`, keywords: ['로보틱', file],
  repo: 'robotiq/robotiq-ros', branch: 'main', urdf: `grippers/robotiq_description/urdf/robotiq_${file}_gripper.urdf.xacro`,
  xacro: true, pkg: { robotiq_description: 'grippers/robotiq_description' }, license: 'BSD-3-Clause', official: true,
});

const WEST = [
  ...kuka('quantec', [['kr120_r2700_2', 'KR 120 R2700-2', 120], ['kr150_r3100_2', 'KR 150 R3100-2', 150], ['kr210_r2700_2', 'KR 210 R2700-2', 210], ['kr210_r3100_2', 'KR 210 R3100-2', 210],
    ['kr240_r2900_2', 'KR 240 R2900-2', 240], ['kr300_r2700_2', 'KR 300 R2700-2', 300], ['kr210_r3300_2_k', 'KR 210 R3300-2 K', 210]]),
  ...kuka('fortec', [['kr240_r3330', 'KR 240 R3330', 240], ['kr340_r3400_2', 'KR 340 R3400-2', 340], ['kr360_r2830', 'KR 360 R2830', 360], ['kr500_r2800_2', 'KR 500 R2800-2', 500],
    ['kr560_r3100_2', 'KR 560 R3100-2', 560], ['kr600_r2830', 'KR 600 R2830', 600], ['kr800_r2800_2', 'KR 800 R2800-2', 800]]),
  ...kuka('iontec', [['kr20_r3100', 'KR 20 R3100', 20], ['kr30_r2100', 'KR 30 R2100', 30], ['kr50_r2100', 'KR 50 R2100', 50], ['kr50_r2500', 'KR 50 R2500', 50], ['kr70_r2100', 'KR 70 R2100', 70]]),
  ...kuka('cybertech', [['kr16_r1610_2', 'KR 16 R1610-2', 16], ['kr16_r2010_2', 'KR 16 R2010-2', 16], ['kr20_r1810_2', 'KR 20 R1810-2', 20], ['kr35_r1840_3', 'KR 35 R1840-3', 35],
    ['kr12_r1450_3_hw', 'KR 12 R1450-3 HW', 12], ['kr8_r1440_2_arc_hw', 'KR 8 R1440-2 arc HW', 8], ['kr8_r2100_2_arc_hw', 'KR 8 R2100-2 arc HW', 8]]),
  ...kuka('agilus', [['kr4_r600', 'KR 4 R600', 4], ['kr6_r700_2', 'KR 6 R700-2', 6], ['kr6_r900_2', 'KR 6 R900-2', 6], ['kr10_r900_2', 'KR 10 R900-2', 10], ['kr10_r1100_2', 'KR 10 R1100-2', 10],
    ['kr7_r900_3', 'KR 7 R900-3', 7], ['kr13_r900_3', 'KR 13 R900-3', 13], ['kr16_r1100_3', 'KR 16 R1100-3', 16]]),
  ...kuka('lbr_iisy', [['lbr_iisy3_r760', 'LBR iisy 3 R760', 3], ['lbr_iisy8_r930', 'LBR iisy 8 R930', 8], ['lbr_iisy11_r1300', 'LBR iisy 11 R1300', 11], ['lbr_iisy15_r930', 'LBR iisy 15 R930', 15]], 'cobot', (kg) => `협동로봇 (${kg}kg)`),
  ...kuka('lbr_iiwa', [['lbr_iiwa14_r820', 'LBR iiwa 14 R820', 14]], 'cobot', (kg) => `7축 협동로봇 (${kg}kg)`),
  ...kuka('lbr_iico', [['lbr_iico7_r900', 'LBR iico 7 R900', 7], ['lbr_iico12_r1260', 'LBR iico 12 R1260', 12]], 'cobot', (kg) => `협동로봇 (${kg}kg)`),
  comau('nj220', 'NJ-220', '6축 로봇 (220kg)'), comau('nj130-26', 'NJ-130-2.6', '6축 로봇 (130kg)'),
  comau('nj4-110', 'NJ4-110', '6축 로봇 (110kg)'), comau('nj4-170-29', 'NJ4-170-2.9', '6축 로봇 (170kg)'), comau('nj60', 'NJ-60', '6축 로봇 (60kg)'),
  onrobot('rg2', 'RG2', '2핑거 그리퍼'), onrobot('rg6', 'RG6', '2핑거 그리퍼'), onrobot('2fg7', '2FG7', '평행 그리퍼'),
  onrobot('3fg15', '3FG15', '3핑거 그리퍼'), onrobot('3fg25', '3FG25', '3핑거 그리퍼'),
  robotiqOfficial('hand_e', 'Hand-E', '평행 그리퍼'), robotiqOfficial('hand_e_c10', 'Hand-E C10', '평행 그리퍼'),
  {
    maker: 'SCHUNK', makerKey: 'schunk', country: 'DE', category: 'gripper', model: 'EGU 60', desc: '전동 평행 그리퍼', keywords: ['schunk', '슝크', 'egu'],
    repo: 'SCHUNK-SE-Co-KG/schunk_mechatronic_gripper_assets', branch: 'main', urdf: 'EGU/EGU%2060/urdf/schunk_egu_60.urdf', license: 'GPL-3.0', official: true,
  },
  {
    maker: 'SCHUNK', makerKey: 'schunk', country: 'DE', category: 'gripper', model: 'EGK 40 AIS', desc: '전동 그리퍼', keywords: ['schunk', '슝크', 'egk'],
    repo: 'SCHUNK-SE-Co-KG/schunk_mechatronic_gripper_assets', branch: 'main', urdf: 'EGK/EGK%2040%20AIS/schunk_egk40_ais.urdf', license: 'GPL-3.0', official: true,
  },
];

// ---------- 센서·비전·셀 부속 (단일 메시) ----------
const part = (maker, makerKey, country, repo, branch, license, official, kw) => (mesh, model, desc, category = 'sensor') => ({
  maker, makerKey, country, category, model, desc, keywords: [...kw, model], repo, branch, mesh, zUp: true, license, official,
});
const rs = part('Intel RealSense', 'realsense', 'US', 'realsenseai/realsense-ros', 'ros2-master', 'Apache-2.0', true, ['realsense', '리얼센스', '뎁스 카메라', 'camera']);
const zivid = part('Zivid', 'zivid', 'NO', 'zivid/zivid-ros', 'master', 'BSD-3-Clause', true, ['zivid', '3d 카메라', 'camera']);
const phoxi = part('Photoneo', 'photoneo', 'SK', 'photoneo/phoxi_camera', 'master', 'MIT', true, ['photoneo', 'phoxi', '3d 스캐너', 'camera']);
const ensenso = part('Ensenso (IDS)', 'ensenso', 'DE', 'ensenso/ros_driver', 'master', 'BSD 계열', true, ['ensenso', 'ids', '3d 카메라', 'camera']);
const oak = part('Luxonis', 'luxonis', 'US', 'luxonis/depthai-ros', 'develop', 'MIT', true, ['luxonis', 'oak', '뎁스 카메라', 'camera']);
const hus = part('센서 모음 (Husarion)', 'husarion', 'PL', 'husarion/husarion_components_description', 'ros2', 'Apache-2.0', false, ['lidar', '라이다']);
const rbk = part('SICK', 'sick', 'DE', 'RobotnikAutomation/robotnik_sensors', 'jazzy-devel', 'BSD 계열 (Robotnik 제작)', false, ['sick', '식', '안전 스캐너', 'safety scanner', 'lidar', '라이다']);
const pf = part('Pepperl+Fuchs', 'pepperlfuchs', 'DE', 'PepperlFuchs/pf_lidar_ros_driver', 'main', 'Apache-2.0', true, ['pepperl', 'fuchs', '페펄', 'lidar', '라이다']);
const ft = part('ATI / OnRobot', 'ati', 'US', 'gbartyzel/ros2_net_ft_driver', 'rolling', 'Apache-2.0', false, ['힘센서', 'force torque', 'ft sensor']);

const PARTS = [
  rs('realsense2_description/meshes/d405.stl', 'D405', '근거리 뎁스 카메라'), rs('realsense2_description/meshes/d415.stl', 'D415', '뎁스 카메라'),
  rs('realsense2_description/meshes/d435.dae', 'D435', '뎁스 카메라'), rs('realsense2_description/meshes/d455.stl', 'D455', '뎁스 카메라'),
  rs('realsense2_description/meshes/l515.dae', 'L515', '라이다 카메라'),
  zivid('zivid_description/meshes/visual/zivid_2_plus.stl', 'Zivid 2+', '산업용 3D 카메라'), zivid('zivid_description/meshes/visual/zivid_3.stl', 'Zivid 3', '산업용 3D 카메라'),
  ...['XS', 'S', 'M', 'L', 'XL'].map((s) => phoxi(`meshes/visual/PhoXi_${s}.f.STL`, `PhoXi 3D Scanner ${s}`, '산업용 3D 스캐너')),
  ...['OAK-1', 'OAK-D-LITE', 'OAK-D-PRO', 'OAK-D-S2', 'OAK-D-POE', 'OAK-D-LR', 'OAK-D-SR'].map((s) => oak(`depthai_descriptions/urdf/models/${s}.stl`, s, 'AI 뎁스 카메라')),
  hus('husarion_components_description/meshes/livox_mid360.glb', 'Livox Mid-360', '3D 라이다'), hus('husarion_components_description/meshes/ouster_os2.glb', 'Ouster OS2', '3D 라이다'),
  hus('husarion_components_description/meshes/ouster_osdome.glb', 'Ouster OSDome', '3D 라이다'), hus('husarion_components_description/meshes/velodyne_puck.glb', 'Velodyne Puck (VLP-16)', '3D 라이다'),
  hus('husarion_components_description/meshes/velodyne_alpha_prime.glb', 'Velodyne Alpha Prime', '3D 라이다'), hus('husarion_components_description/meshes/zed2.glb', 'Stereolabs ZED 2', '스테레오 카메라'),
  hus('husarion_components_description/meshes/zedx.glb', 'Stereolabs ZED X', '스테레오 카메라'), hus('husarion_components_description/meshes/orbbec_astra.glb', 'Orbbec Astra', '뎁스 카메라'),
  rbk('robotnik_sensors/meshes/2d_lidar/sick/microscan3.dae', 'microScan3', '안전 레이저 스캐너'), rbk('robotnik_sensors/meshes/2d_lidar/sick/nanoscan3.stl', 'nanoScan3', '안전 레이저 스캐너'),
  rbk('robotnik_sensors/meshes/2d_lidar/sick/outdoorscan3.dae', 'outdoorScan3', '안전 레이저 스캐너'), rbk('robotnik_sensors/meshes/2d_lidar/sick/s300.dae', 'S300', '안전 레이저 스캐너'),
  rbk('robotnik_sensors/meshes/2d_lidar/sick/s3000.dae', 'S3000', '안전 레이저 스캐너'), rbk('robotnik_sensors/meshes/2d_lidar/sick/tim571.dae', 'TiM571', '2D 라이다'),
  rbk('robotnik_sensors/meshes/2d_lidar/sick/picoscan120.stl', 'picoScan120', '2D 라이다'),
  pf('src/pf_description/meshes/R2000.stl', 'R2000', '2D 라이다'), pf('src/pf_description/meshes/R2300.stl', 'R2300', '멀티레이어 라이다'),
  ft('net_ft_description/meshes/visual/ati_axia80_ft_sensor.dae', 'ATI Axia80', '6축 힘·토크 센서'), ft('net_ft_description/meshes/visual/ati_gamma_ip65_ft_sensor.dae', 'ATI Gamma IP65', '6축 힘·토크 센서'),
  ft('net_ft_description/meshes/visual/onrobot_hexe_v2_ft_sensor.dae', 'OnRobot HEX-E v2', '6축 힘·토크 센서'),
];

export const EXTRA_VIEW = [...KR, ...JP, ...XACRO, ...CN, ...XACRO2, ...WEST, ...PARTS];
