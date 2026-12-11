// 로봇 외 설비·보조품 (브랜드 없는 범용 모델). 로그인 없이 바로 불러올 수 있는 공개 파일만 수록.
const FUEL = 'https://fuel.gazebosim.org/1.0';
const fuel = (owner, name, file, model, category, desc, license = 'CC-BY-4.0', keywords = []) => ({
  maker: owner === 'Open-RMF' ? 'Open-RMF (범용)' : 'Open Robotics (범용)', makerKey: owner === 'Open-RMF' ? 'openrmf' : 'openrobotics',
  country: 'US', category, model, desc, keywords: [name, ...keywords], license, zUp: !file.endsWith('.dae'), meshScale: name === 'Euro pallet' ? 0.1 : undefined,
  meshUrl: `${FUEL}/${owner}/models/${encodeURIComponent(name)}/tip/files/${file}`,
  page: `https://app.gazebosim.org/${owner}/fuel/models/${encodeURIComponent(name)}`, pageLabel: `Gazebo Fuel · ${owner}/${name}`,
});

const ARIAC = 'https://raw.githubusercontent.com/usnistgov/ARIAC';
const ariac = (branch, path, model, category, desc, keywords = []) => ({
  maker: 'NIST ARIAC (범용)', makerKey: 'nist', country: 'US', category, model, desc, keywords,
  license: branch === 'ariac2024' ? 'NIST 퍼블릭 도메인 고지' : 'NIST 저작물 (ariac2025 브랜치에는 라이선스 파일 없음 — 확인 필요)',
  meshUrl: `${ARIAC}/${branch}/${path}`,
  page: `https://github.com/usnistgov/ARIAC/tree/${branch}/${path.replace(/\/[^/]+$/, '')}`, pageLabel: 'usnistgov/ARIAC',
});

const AWS = 'https://raw.githubusercontent.com/aws-robotics/aws-robomaker-small-warehouse-world/ros2/models';
const aws = (name, model, category, desc, keywords = []) => ({
  maker: 'AWS RoboMaker (범용)', makerKey: 'aws', country: 'US', category, model, desc, keywords, license: 'MIT-0',
  meshUrl: `${AWS}/${name}/meshes/${name}_visual.DAE`,
  page: `https://github.com/aws-robotics/aws-robomaker-small-warehouse-world/tree/ros2/models/${name}`, pageLabel: 'aws-robomaker-small-warehouse-world',
});

export const GENERIC_ASSETS = [
  fuel('OpenRobotics', 'Forklift', 'base_visual.glb', '지게차', 'conveyor', '카운터밸런스 지게차', 'CC-BY-4.0', ['forklift', '포크리프트']),
  fuel('OpenRobotics', 'Pallet_Jack', 'base_visual.glb', '핸드 파렛트 트럭', 'conveyor', '수동 파렛트 잭', 'CC-BY-4.0', ['pallet jack', '핸드자키', '자키']),
  fuel('OpenRobotics', 'Pallet_Standard', 'base_visual.glb', '표준 파렛트', 'conveyor', '목재 파렛트', 'CC-BY-4.0', ['pallet', '팔레트']),
  fuel('OpenRobotics', 'Euro pallet', 'meshes/pallet.dae', '유로 파렛트', 'conveyor', 'EUR 규격 파렛트', 'CC0-1.0', ['pallet', '팔레트']),
  fuel('OpenRobotics', 'Pallet_Rack', 'base_visual.glb', '파렛트 랙', 'conveyor', '창고용 중량 랙', 'CC-BY-4.0', ['rack', '선반', '랙']),
  fuel('OpenRobotics', 'Pallet_Rack_Section', 'base_visual.glb', '파렛트 랙 (단위 섹션)', 'conveyor', '조립식 랙 한 구간', 'CC-BY-4.0', ['rack', '선반', '랙']),
  fuel('OpenRobotics', 'Packing_Station', 'base_visual.glb', '포장 작업대', 'cell', '물류 포장 스테이션', 'CC-BY-4.0', ['packing', '작업대']),
  fuel('OpenRobotics', 'Handtruck_01', 'base_visual.glb', '핸드 트럭', 'conveyor', '2륜 손수레', 'CC-BY-4.0', ['hand truck', '손수레', '대차']),
  fuel('OpenRobotics', '55gal_Drum', 'base_visual.glb', '200L 드럼통', 'conveyor', '55갤런 스틸 드럼', 'CC-BY-4.0', ['drum', '드럼']),
  fuel('OpenRobotics', 'Ladder_01', 'base_visual.glb', '작업 사다리', 'cell', '접이식 사다리', 'CC-BY-4.0', ['ladder']),
  fuel('OpenRobotics', 'Electrical Box', 'meshes/Electrical%20Box.dae', '전기 박스', 'control', '분전함·전장 박스', 'CC0-1.0', ['electrical box', '분전함', '전장']),
  fuel('OpenRobotics', 'MetalCabinet', 'meshes/MetalCabinet.obj', '철제 캐비닛', 'cell', '공구·자재 보관함', 'CC-BY-4.0', ['cabinet', '보관함']),
  fuel('Open-RMF', 'conveyor_block', 'meshes/conveyor_block_visual.glb', '컨베이어 블록', 'conveyor', '작업셀용 컨베이어 유닛', 'CC-BY-4.0', ['conveyor', '컨베이어']),
  fuel('Open-RMF', 'agv_conveyor', 'meshes/agv_conveyor_visual.glb', '컨베이어 탑재 AGV', 'mobile', '상부 컨베이어가 달린 무인운반차', 'CC-BY-4.0', ['agv', '무인운반차']),
  fuel('Open-RMF', 'enclosure', 'meshes/enclosure_visual.glb', '작업셀 인클로저', 'cell', '로봇 셀 안전 인클로저', 'CC-BY-4.0', ['safety', 'fence', '안전펜스', '펜스']),
  fuel('Open-RMF', 'tray', 'meshes/tray_visual.glb', '트레이', 'conveyor', '작업셀 부품 트레이', 'CC-BY-4.0', ['tray']),

  ariac('ariac2025', 'ariac_gz/models/inspection_conveyor/meshes/conveyor.glb', '검사 컨베이어', 'conveyor', '검사 공정용 컨베이어', ['conveyor', '컨베이어']),
  ariac('ariac2025', 'ariac_gz/models/agv/meshes/agv.glb', 'AGV (무인운반차)', 'mobile', '키트 운반용 AGV', ['agv', '무인운반차']),
  ariac('ariac2025', 'ariac_gz/models/battery_cell/meshes/li-ion/base.glb', '리튬이온 배터리 셀', 'machine', '배터리 조립 공정용 셀', ['battery', '배터리', '이차전지']),
  ariac('ariac2025', 'ariac_gz/models/battery_module/meshes/visual/bottom_shell.glb', '배터리 모듈 하부 케이스', 'machine', '배터리 모듈 셸', ['battery', '배터리', '모듈']),
  ariac('ariac2025', 'ariac_gz/models/voltage_testing_stand/meshes/voltage_testing_stand.glb', '전압 검사 스탠드', 'machine', '배터리 전압 검사 스테이션', ['battery', '배터리', '검사']),
  ariac('ariac2025', 'ariac_gz/models/voltage_tester/meshes/voltage_tester.glb', '전압 검사기', 'machine', '배터리 전압 테스터', ['battery', '배터리', '검사']),
  ariac('ariac2025', 'ariac_gz/models/kit_tray/meshes/kit_tray_visual.glb', '키팅 트레이', 'conveyor', '부품 키팅용 트레이', ['tray', '키팅']),
  ariac('ariac2025', 'ariac_gz/models/sensors/break_beam/meshes/break_beam.glb', '포토 센서 (투수광)', 'sensor', '브레이크 빔 센서', ['break beam', '광전센서', '포토센서']),
  ariac('ariac2025', 'ariac_gz/models/sensors/camera/meshes/camera.glb', '산업용 카메라', 'sensor', '비전 검사 카메라', ['camera', '비전']),
  ariac('ariac2025', 'ariac_gz/models/sensors/lidar/meshes/lidar.glb', '라이다 센서', 'sensor', '레이저 스캐너', ['lidar', '라이다']),
  ariac('ariac2025', 'ariac_gz/models/sensors/distance/meshes/distance_sensor.glb', '거리 센서', 'sensor', '근접·거리 측정 센서', ['distance', '근접센서']),
  ariac('ariac2025', 'ariac_description/meshes/tool_changer/tool_changer.glb', '툴 체인저', 'peripheral', '로봇 공구 교환 장치', ['tool changer', '툴체인저']),
  ariac('ariac2024', 'ariac_gazebo/models/conveyor_belt/meshes/conveyor.dae', '벨트 컨베이어', 'conveyor', '벨트식 컨베이어', ['conveyor', '컨베이어']),
  ariac('ariac2024', 'ariac_gazebo/models/parts_bin/meshes/bin_exterior.dae', '부품 빈', 'conveyor', '부품 적재함', ['bin', '부품함']),
  ariac('ariac2024', 'ariac_gazebo/models/kit_tray_table/meshes/kit_tray_table.dae', '키트 트레이 테이블', 'cell', '트레이 거치 작업대', ['table', '작업대']),

  aws('aws_robomaker_warehouse_PalletJackB_01', '파렛트 잭 (창고형)', 'conveyor', '수동 파렛트 잭', ['pallet jack', '자키']),
  aws('aws_robomaker_warehouse_ShelfD_01', '창고 선반 D', 'conveyor', '박스 적재 선반', ['shelf', '선반', '랙']),
  aws('aws_robomaker_warehouse_ShelfE_01', '창고 선반 E', 'conveyor', '박스 적재 선반', ['shelf', '선반', '랙']),
  {
    maker: 'IFRA Cranfield (범용)', makerKey: 'ifra', country: 'GB', category: 'conveyor', model: '벨트 컨베이어 (IFRA)', desc: '시뮬레이션용 벨트 컨베이어',
    keywords: ['conveyor', '컨베이어'], license: 'Apache-2.0',
    meshUrl: 'https://raw.githubusercontent.com/IFRA-Cranfield/IFRA_ConveyorBelt/humble/conveyorbelt_gazebo/models/conveyor_belt/meshes/conveyor_belt.dae',
    page: 'https://github.com/IFRA-Cranfield/IFRA_ConveyorBelt', pageLabel: 'IFRA-Cranfield/IFRA_ConveyorBelt',
  },
];

// 사이트에서 직접 받아야 하는 라이브러리·자료
export const LIBRARY_LINKS = [
  { maker: 'Gazebo Fuel', country: 'US', category: 'library', title: 'Gazebo Fuel 모델 라이브러리', url: 'https://app.gazebosim.org/fuel/models', covers: '지게차·파렛트·랙·컨베이어·AGV 등 물류 소품 (대부분 CC-BY-4.0 / CC0)', formats: ['GLB', 'DAE', 'OBJ', 'SDF'], login: false, note: '공개 API로 로그인 없이 파일을 직접 불러올 수 있음.' },
  { maker: 'Sketchfab', country: 'FR', category: 'library', title: 'Sketchfab (CC 라이선스 모델)', url: 'https://sketchfab.com/search?features=downloadable&q=factory&type=models', covers: '사용자 제작 PLC(Siemens S7), CNC 선반·밀링, 컨베이어, 프레스, 제어반, 스태커 크레인 등', formats: ['glTF', 'GLB', 'USDZ'], login: true, note: '모델별 CC 라이선스. 파일 다운로드는 Sketchfab 로그인 필요, 검색·정보 API는 공개.' },
  { maker: 'Sketchfab', country: 'FR', category: 'control', title: 'Siemens SIMATIC S7-1200 PLC (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-83a800f6ca824d37859f575e4b505e31', covers: 'Siemens S7-1200 CPU, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['plc', 'siemens', '지멘스'] },
  { maker: 'Sketchfab', country: 'FR', category: 'control', title: 'Siemens S7-1500 / S7-1200 PLC 랙 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-350a13f29f7a462bb6651f961878c58c', covers: 'Siemens PLC 랙 구성, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['plc', 'siemens', '지멘스'] },
  { maker: 'Sketchfab', country: 'FR', category: 'control', title: '자동화 제어반 샘플 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-bee84d14ec3f43bc89645d4ba7c533d4', covers: '제어반·자동화 패널, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['panel', '제어반', '캐비닛'] },
  { maker: 'Sketchfab', country: 'FR', category: 'machine', title: 'CNC 선반 T250 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-cb1330fa083c48dca6231df2b114a952', covers: 'CNC 선반, CC-BY (브랜드 미확인)', formats: ['glTF', 'GLB'], login: true, keywords: ['cnc', 'lathe', '선반'] },
  { maker: 'Sketchfab', country: 'FR', category: 'machine', title: 'VENTIS 3015 AJ 파이버 레이저 가공기 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-dbee83a03ccb4a2c9d78d85ddfc4cada', covers: '레이저 절단기, CC-BY (Amada 기종으로 보이나 미확인)', formats: ['glTF', 'GLB'], login: true, keywords: ['laser', '레이저', 'amada'] },
  { maker: 'Sketchfab', country: 'FR', category: 'machine', title: '유압 프레스 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-0998c9054c3b4c7b9b1f6cf2f2b40d45', covers: '유압 프레스, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['press', '프레스'] },
  { maker: 'Sketchfab', country: 'FR', category: 'conveyor', title: '스태커 크레인 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-68c717dc454f450f8dee267d5b6f71f7', covers: '자동창고(AS/RS) 스태커 크레인, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['stacker', 'asrs', '자동창고'] },
  { maker: 'Sketchfab', country: 'FR', category: 'conveyor', title: '저폴리 컨베이어 (사용자 제작)', url: 'https://sketchfab.com/3d-models/none-fe72a89566b04b45b79d3e9297a6a5cf', covers: '롤러·벨트 컨베이어, CC-BY', formats: ['glTF', 'GLB'], login: true, keywords: ['conveyor', '컨베이어'] },
  { maker: 'Poly Haven', country: 'NL', category: 'library', title: 'Poly Haven 산업 소품', url: 'https://polyhaven.com/models', covers: '드릴 프레스, 천장 크레인, 공구 카트, 발전기, 용접 카트, 컴프레서, 배관, 철망 펜스 등 (CC0)', formats: ['glTF', 'FBX', 'USD', 'blend'], login: false, note: '실사 수준 텍스처 포함. 생산 장비는 없고 소품 위주.' },
  { maker: 'NVIDIA', country: 'US', category: 'library', title: 'NVIDIA SimReady Warehouse (Hugging Face)', url: 'https://huggingface.co/datasets/nvidia/PhysicalAI-SimReady-Warehouse-01', covers: '창고 자산 753종 (CC-BY-4.0)', formats: ['USD'], login: false, note: 'USD 형식이라 GLB 변환 필요.' },
  { maker: 'NVIDIA', country: 'US', category: 'library', title: 'NVIDIA Omniverse 산업·창고 자산 팩', url: 'https://docs.omniverse.nvidia.com/usd/latest/usd_content_samples/downloadable_packs.html', covers: '컨베이어, 랙, 안전펜스, 파렛트, IBC 탱크, 드럼 등 수백 종', formats: ['USD'], login: false, note: '수 GB 단위 ZIP. Omniverse 라이선스 약관 적용 — 재배포 조건 확인 필요.' },
  { maker: 'NVIDIA', country: 'US', category: 'library', title: 'NVIDIA Isaac Sim 자산', url: 'https://docs.isaacsim.omniverse.nvidia.com/latest/assets/usd_assets_overview.html', covers: '창고 환경, 컨베이어, 지게차, 로봇 240여 종', formats: ['USD'], login: false, note: '자산 라이선스 미확인. USD → GLB 변환 필요.' },
  { maker: 'FreeCAD', country: '', category: 'control', title: 'FreeCAD 부품 라이브러리', url: 'https://github.com/FreeCAD/FreeCAD-library', covers: '공압 실린더, FESTO 솔레노이드 밸브, 차단기, 유로 파렛트, 알루미늄 프로파일 등 (CC-BY-3.0)', formats: ['STEP', 'FCStd', 'STL'], login: false, keywords: ['공압', '실린더', '밸브', 'festo'] },
  { maker: 'GrabCAD', country: 'US', category: 'library', title: 'GrabCAD 커뮤니티 라이브러리', url: 'https://grabcad.com/library', covers: '사용자 제작 CAD: FOUP, 웨이퍼 로봇, CNC, 컨베이어, PLC, 공압 부품 등', formats: ['STEP', 'IGES', 'SLDPRT', 'STL'], login: true, note: '비상업 이용 조건. 직접 열어 확인하지는 못함 (접속 차단).' },
  { maker: 'TraceParts', country: 'FR', category: 'library', title: 'TraceParts 제조사 CAD 카탈로그', url: 'https://www.traceparts.com', covers: '공압·리니어·자동화 부품 제조사 공식 CAD', formats: ['STEP'], login: true, note: '무료 회원가입 필요. 재배포 불가로 알려짐 (약관 직접 확인 못함).' },
  { maker: 'CADENAS', country: 'DE', category: 'library', title: '3Dfindit / PARTcommunity', url: 'https://www.3dfindit.com', covers: 'SMC·Festo·THK 등 부품 제조사 카탈로그', formats: ['STEP'], login: true, note: '회원가입 필요. 직접 열어 확인하지는 못함 (접속 차단).' },
];
