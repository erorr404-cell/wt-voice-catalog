// Russian labels for voice concepts. Keys are concept names with the
// `voice_message_` prefix removed (except common bank where it is kept/optional).

const ROLE_G = {
  commander: 'Командир',
  driver: 'Механик-водитель',
  gunner: 'Наводчик',
  loader: 'Заряжающий',
  chief: 'Старший командир',
  artillery: 'Артиллерия',
  aviation: 'Авиация',
};

const G_COMMANDER = {
  art_barrage: 'Заградительный огонь',
  art_coordinates: 'Координаты для артиллерии',
  art_destroy: 'Уничтожить артиллерией',
  art_on_me: 'Огонь по моим координатам',
  art_request: 'Запросить артиллерию',
  bail: 'Покинуть машину',
  battle_start: 'К бою!',
  correction_left: 'Левее',
  correction_right: 'Правее',
  correction_target_destroyed_nice_shot: 'Цель уничтожена! Отличный выстрел!',
  crew_lost: 'Потерян член экипажа',
  drone: 'Дрон',
  engine_prepare: 'Приготовиться к запуску двигателя',
  engine_start: 'Запустить двигатель',
  engine_stop: 'Заглушить двигатель',
  load_APCR: 'Зарядить подкалиберный (APCR)',
  load_AP: 'Зарядить бронебойный (AP)',
  load_HEAT: 'Зарядить кумулятивный (HEAT)',
  load_HESH: 'Зарядить фугасный с пластическим зарядом (HESH)',
  load_HE: 'Зарядить осколочно-фугасный (HE)',
  load_canister: 'Зарядить картечью',
  load_flares: 'Зарядить дымовые гранаты',
  load_frag: 'Зарядить осколочный',
  load_missile: 'Зарядить ракету (ПТУР)',
  load_sabot: 'Зарядить подкалиберный (APFSDS)',
  load_shrapnel: 'Зарядить шрапнельный',
  load_smoke: 'Зарядить дымовой',
  move_backward: 'Назад',
  move_faster: 'Быстрее',
  move_forward: 'Вперёд',
  move_revvs: 'Больше оборотов',
  move_slower: 'Медленнее',
  move_stop: 'Стой',
  night_vision_off: 'Выключить приборы ночного видения',
  night_vision_on: 'Включить приборы ночного видения',
  reload: 'Перезаряжай',
  shot: 'Выстрел',
  shovel_off: 'Убрать отвал',
  shovel_on: 'Опустить отвал',
  stabilizer_off: 'Выключить стабилизатор',
  stabilizer_on: 'Включить стабилизатор',
  target: 'Цель',
  target_APC: 'Цель — БТР (APC)',
  target_BMP: 'Цель — БМП (BMP)',
  target_IFV: 'Цель — БМП (IFV)',
  target_MLRS: 'Цель — РСЗО (MLRS)',
  target_SAM: 'Цель — ЗРК (SAM)',
  target_SPAA: 'Цель — ЗСУ (SPAA)',
  target_abrams: 'Цель — Abrams',
  target_aircraft: 'Цель — самолёт',
  target_car: 'Цель — автомобиль',
  target_distance: 'Цель — дистанция',
  target_enemy: 'Цель — противник',
  target_helicopter: 'Цель — вертолёт',
  target_leclerc: 'Цель — Leclerc',
  target_leopard: 'Цель — Leopard',
  target_merkava: 'Цель — Merkava',
  target_near: 'Цель — рядом',
  target_on_the_move: 'Цель — на ходу',
  target_panther: 'Цель — Panther',
  target_t34: 'Цель — T-34',
  target_t64: 'Цель — T-64',
  target_t72: 'Цель — T-72',
  target_t80: 'Цель — T-80',
  target_tank: 'Цель — танк',
  target_tiger: 'Цель — Tiger',
  target_vehicle: 'Цель — техника',
  ucav_launch: 'Запуск ударного БПЛА',
  ucav_recover: 'Возврат ударного БПЛА',
};

const G_DRIVER = {
  armor_breached: 'Броня пробита!',
  battle_ready: 'Готов к бою',
  correction_bracketed: 'Цель в вилке',
  correction_hit: 'Есть попадание',
  correction_left: 'Левее',
  correction_retreat: 'Отходим',
  correction_right: 'Правее',
  correction_target_destroyed_revenge: 'Цель уничтожена! Отомстили!',
  correction_target_hit: 'Цель поражена',
  correction_target_next: 'Следующая цель',
  correction_undershoot: 'Недолёт',
  damaged: 'Повреждение',
  driver_controls_damaged: 'Приводы управления повреждены',
  driver_controls_repaired: 'Приводы управления восстановлены',
  engine_fuel_leak: 'Течь топлива',
  engine_ready: 'Двигатель готов',
  engine_repaired: 'Двигатель восстановлен',
  engine_stalled: 'Двигатель заглох',
  fire_engine: 'Пожар в двигателе!',
  fire_extinguished: 'Пожар потушен',
  fire_fighting_compartment: 'Пожар в боевом отделении!',
  fire_munition_compartment: 'Горит боеукладка!',
  fire: 'Пожар!',
  gunner_stunned: 'Наводчик контужен',
  gunner_unconscious: 'Наводчик без сознания',
  left_track: 'Левая гусеница',
  loader_stunned: 'Заряжающий контужен',
  loader_unconscious: 'Заряжающий без сознания',
  move_forward: 'Едем вперёд',
  obstacle: 'Препятствие',
  on_the_move: 'На ходу',
  radiator_damaged: 'Радиатор повреждён',
  right_track: 'Правая гусеница',
  running_gear_damaged: 'Ходовая повреждена',
  taking_command: 'Принимаю командование',
  track_lost: 'Гусеница слетела',
  tracks_repaired: 'Гусеницы восстановлены',
  transmission_damaged: 'Трансмиссия повреждена',
  turning_left: 'Поворот налево',
  turning_right: 'Поворот направо',
  weve_been_hit: 'Нас подбили!',
  wheel_lost: 'Колесо потеряно',
  wheel_repaired: 'Колесо восстановлено',
};

const G_GUNNER = {
  armor_breached: 'Броня пробита!',
  autoloader_damaged: 'Автомат заряжания повреждён',
  autoloader_repaired: 'Автомат заряжания восстановлен',
  barrel_damaged: 'Ствол орудия повреждён',
  battle_ready: 'Готов к бою',
  breech_damaged: 'Затвор повреждён',
  cannon_drives_repaired: 'Приводы орудия восстановлены',
  cannon_ready: 'Орудие готово',
  damaged: 'Повреждение',
  driver_stunned: 'Механик-водитель контужен',
  driver_unconscious: 'Механик-водитель без сознания',
  electronic_damaged: 'Электроника повреждена',
  electronic_repaired: 'Электроника восстановлена',
  elevation_drive_damaged: 'Вертикальный привод повреждён',
  elevation_drive_repaired: 'Вертикальный привод восстановлен',
  fire_control_damaged: 'Система управления огнём повреждена',
  fire_control_repaired: 'Система управления огнём восстановлена',
  fire_engine: 'Пожар в двигателе!',
  fire_extinguished: 'Пожар потушен',
  fire_fighting_compartment: 'Пожар в боевом отделении!',
  fire_munition_compartment: 'Горит боеукладка!',
  fire: 'Огонь!',
  guided_weapon_ctrl_damaged: 'Управление управляемым вооружением повреждено',
  guided_weapon_ctrl_repaired: 'Управление управляемым вооружением восстановлено',
  loader_stunned: 'Заряжающий контужен',
  loader_unconscious: 'Заряжающий без сознания',
  mg_aa_lost: 'Зенитный пулемёт потерян',
  mg_directional_lost: 'Курсовой пулемёт потерян',
  mg_ready: 'Пулемёт готов',
  misfire: 'Осечка!',
  power_damaged: 'Приводы питания повреждены',
  power_repaired: 'Приводы питания восстановлены',
  rotation_drive_damaged: 'Привод горизонтальной наводки повреждён',
  rotation_drive_repaired: 'Привод горизонтальной наводки восстановлен',
  shot: 'Выстрел!',
  stabilizer_damaged: 'Стабилизатор повреждён',
  stabilizer_repaired: 'Стабилизатор восстановлен',
  taking_command: 'Принимаю командование',
  turret_left: 'Башня влево',
  turret_right: 'Башня вправо',
  weve_been_hit: 'Нас подбили!',
};

const G_LOADER = {
  armor_breached: 'Броня пробита!',
  battle_ready: 'Готов к бою',
  damaged: 'Повреждение',
  driver_stunned: 'Механик-водитель контужен',
  driver_unconscious: 'Механик-водитель без сознания',
  fire_engine: 'Пожар в двигателе!',
  fire_extinguished: 'Пожар потушен',
  fire_fighting_compartment: 'Пожар в боевом отделении!',
  fire_munition_compartment: 'Горит боеукладка!',
  fire: 'Пожар!',
  gunner_stunned: 'Наводчик контужен',
  gunner_unconscious: 'Наводчик без сознания',
  load_APCR: 'Заряжаю подкалиберный (APCR)',
  load_AP: 'Заряжаю бронебойный (AP)',
  load_HEAT: 'Заряжаю кумулятивный (HEAT)',
  load_HESH: 'Заряжаю фугасный с пластическим зарядом (HESH)',
  load_HE: 'Заряжаю осколочно-фугасный (HE)',
  load_canister: 'Заряжаю картечью',
  load_flares: 'Заряжаю дымовые гранаты',
  load_frag: 'Заряжаю осколочный',
  load_missile: 'Заряжаю ракету (ПТУР)',
  load_sabot: 'Заряжаю подкалиберный (APFSDS)',
  load_shrapnel: 'Заряжаю шрапнельный',
  load_smoke: 'Заряжаю дымовой',
  mg_ready: 'Пулемёт готов',
  taking_command: 'Принимаю командование',
  weve_been_hit: 'Нас подбили!',
};

const G_CHIEF = {
  air_danger: 'Воздушная опасность!',
  artillery_danger: 'Артобстрел!',
  battle_loose_nuke: 'Ядерный удар — поражение',
  battle_loose: 'Поражение',
  battle_start: 'Бой начался',
  battle_win_nuke: 'Ядерный удар — победа',
  battle_win: 'Победа',
};

const G_ARTILLERY = {
  acknowledged: 'Принято',
  bracketed: 'Цель в вилке',
  open_fire: 'Огонь!',
  understood: 'Понял',
};

const G_AVIATION = {
  on_the_way: 'На подходе',
};

const GROUND_DICTS = {
  commander: G_COMMANDER,
  driver: G_DRIVER,
  gunner: G_GUNNER,
  loader: G_LOADER,
  chief: G_CHIEF,
  artillery: G_ARTILLERY,
  aviation: G_AVIATION,
};

export function groundLabel(base) {
  const c = base.replace(/^voice_message_/, '');
  let m;
  if ((m = c.match(/^artillery_([0-9]+|[A-J])$/))) return `Артиллерия: ${m[1]}`;
  if ((m = c.match(/^commander_art_([0-9]+|[A-J])$/))) return `Командир: артиллерия — ${m[1]}`;
  if ((m = c.match(/^commander_target_(\d+)_m$/))) return `Командир: цель — ${m[1]} м`;
  if ((m = c.match(/^commander_target_(\d+)_h$/))) return `Командир: цель — ${m[1]} ч`;
  if ((m = c.match(/^commander_correction_(\d+)$/)))
    return `Командир: корректировка ${parseInt(m[1], 10)}`;
  for (const [role, dict] of Object.entries(GROUND_DICTS)) {
    if (c === role) return ROLE_G[role];
    if (c.startsWith(role + '_')) {
      const rest = c.slice(role.length + 1);
      if (dict[rest]) return `${ROLE_G[role]}: ${dict[rest]}`;
      return `${ROLE_G[role]}: ${humanize(rest)}`;
    }
  }
  return humanize(c);
}

// ---------------------------------------------------------------- common (radio / aviation)

const C_EXACT = {
  attack_enemy_base: 'Атаковать базу противника',
  attack_enemy_troops: 'Атаковать войска противника',
  attack_target: 'Атаковать цель',
  attacking_target: 'Атакую цель',
  attention_to_point: 'Внимание на точку',
  check_your_six: 'Проверь хвост!',
  cover_base: 'Прикрыть базу',
  cover_me: 'Прикрой меня!',
  follow_me: 'За мной!',
  landing: 'Посадка',
  no: 'Нет',
  reloading: 'Перезаряжаюсь',
  repairing: 'Ремонтируюсь',
  return_to_base: 'Возвращаюсь на базу',
  sorry: 'Извините',
  thank_you: 'Спасибо',
  well_done: 'Отлично сделано',
  yes: 'Да',
  air: 'Воздух!',
  air_recon: 'Воздушная разведка',
  air_support: 'Авиационная поддержка',
  degrees: 'Градусы',
  height: 'Высота',
  recon_enemy_spotted: 'Разведка: замечен противник',
  target_for_airstrike: 'Цель для авиаудара',
  tech_assist: 'Техническая поддержка',
  mission_complete_fx: 'Задание выполнено (эффект)',
  base_player_inZone_air: 'Игрок в воздушной зоне',
  base_player_inZone_ground: 'Игрок в наземной зоне',
  base_player_inZone_leave: 'Игрок покинул зону',
  base_AD_mission_start: 'Начало боя: господство в воздухе (AD)',
  base_AfD_mission_start: 'Начало боя: захват аэродрома (AfD)',
  base_BC_mission_start: 'Начало боя: сражение (BC)',
  base_BfD_mission_start: 'Начало боя: оборона базы (BfD)',
  pilot_base_destroyed_ally: 'Пилот: база союзников уничтожена',
  pilot_base_destroyed_enemy: 'Пилот: база противника уничтожена',
  pilot_capture_gm_ally: 'Пилот: союзники захватывают',
  pilot_capture_gm_enemy: 'Пилот: противник захватывает',
  pilot_capture_zone_ally: 'Пилот: союзники захватывают зону',
  pilot_capture_zone_enemy: 'Пилот: противник захватывает зону',
  pilot_reinforcements_air_ally: 'Пилот: подкрепление союзников в воздухе',
  pilot_reinforcements_air_enemy: 'Пилот: подкрепление противника в воздухе',
};

export function commonLabel(base) {
  const c = base.replace(/^voice_message_/, '');
  if (C_EXACT[c]) return C_EXACT[c];
  let m;
  if ((m = c.match(/^attack_([A-D])$/))) return `Атаковать точку ${m[1]}`;
  if ((m = c.match(/^defend_([A-D])$/))) return `Защищать точку ${m[1]}`;
  if ((m = c.match(/^bearing_(\d+)$/))) return `Азимут ${m[1]}°`;
  if ((m = c.match(/^(\d+)_(m|ft)$/)))
    return `Дистанция ${m[1]} ${m[2] === 'm' ? 'м' : 'футов'}`;
  if ((m = c.match(/^mission_complete_victory_(\d+)_(\d+)$/)))
    return `Задание выполнено: победа (${m[1]}-${m[2]})`;
  if ((m = c.match(/^pilot_base_underattack_(\d+)$/)))
    return `Пилот: база под атакой (${m[1]})`;
  if ((m = c.match(/^pilot_point_underattack_(\d+)$/)))
    return `Пилот: точка под атакой (${m[1]})`;
  if ((m = c.match(/^pilot_mission_complete_(\d+)$/)))
    return `Пилот: задание выполнено (${m[1]})`;
  if ((m = c.match(/^pilot_mission_fail_(\d+)$/))) return `Пилот: задание провалено (${m[1]})`;
  if ((m = c.match(/^pilot_mission_start_add(\d+)$/)))
    return `Пилот: дополнительная задача (${m[1]})`;
  if ((m = c.match(/^pilot_capture_ground_(ally|enemy)(\d+)$/)))
    return `Пилот: ${m[1] === 'ally' ? 'союзные' : 'вражеские'} наземные войска захватывают точку ${m[2]}`;
  if ((m = c.match(/^pilot_tickets_lead_(continue|start|zone)_(ally|enemy)_(\d+)$/))) {
    const kind = { continue: 'преимущество сохраняется', start: 'вышли вперёд', zone: 'по зонам' }[
      m[1]
    ];
    return `Пилот: ${m[2] === 'ally' ? 'союзники' : 'противник'} — ${kind} по очкам (${m[3]})`;
  }
  return humanize(c);
}

// ---------------------------------------------------------------- naval

const N_COMMANDER = {
  abandon_ship: 'Покинуть корабль',
  ascent_done: 'Всплытие завершено',
  ascent: 'Всплытие',
  battle_start_ship: 'Боевая тревога (корабль)',
  battle_start_submarine: 'Боевая тревога (подлодка)',
  depth_periscope: 'Глубина по перископу',
  diving_start_depth: 'Начало погружения (глубина)',
  diving_trim_start_depth: 'Начало погружения с дифферентом',
  diving: 'Погружение',
  fire: 'Огонь!',
  move_average: 'Средний ход',
  move_backward: 'Задний ход',
  move_forward: 'Передний ход',
  rbu_fire: 'Огонь РБУ',
  rudder_left_full: 'Руль лево на борт',
  rudder_right_full: 'Руль право на борт',
  salvo: 'Залп',
  ship_bombs_prepare: 'Приготовить глубинные бомбы',
  ship_mines_prepare: 'Приготовить мины',
  ship_torpedoes_prepare: 'Приготовить торпеды',
  submarine_aft_torpedoes_prepare: 'Приготовить кормовые торпедные аппараты',
  submarine_bow_torpedoes_prepare: 'Приготовить носовые торпедные аппараты',
  supportPlane_launch: 'Запуск самолёта поддержки',
  survivability: 'Живучесть',
  we_lost: 'Мы проиграли',
  we_won: 'Мы победили',
  battle_alarm: 'Боевая тревога',
  silence: 'Тишина',
  silence_over: 'Тишина окончена',
  drying_compartments: 'Осушение отсеков',
  fight_fire: 'Тушить пожар',
  straighten_roll: 'Выровнять крен',
  target: 'Цель',
  ship_smokes: 'Дымовая завеса',
  zrk_ready: 'ЗРК готов',
  rbu_ready: 'РБУ готов',
  diving_stop: 'Стоп погружение',
  diving_stop_depth: 'Стоп погружение (глубина)',
  ascent_depth: 'Глубина всплытия',
  periscope: 'Перископ',
  periscope_down: 'Перископ опущен',
  periscope_up: 'Перископ поднят',
  move_fast: 'Полный ход',
  move_full_speed: 'Полный ход',
  move_slow: 'Малый ход',
  move_stop: 'Стоп машина',
  rudder_left: 'Руль влево',
  rudder_right: 'Руль вправо',
  rudder_straight: 'Руль прямо',
  attack_aircraft: 'Атака самолёта',
  aircraft: 'Самолёт',
  battlecruiser: 'Линейный крейсер',
  battleship: 'Линкор',
  boat: 'Катер',
  bomber: 'Бомбардировщик',
  carrier: 'Авианосец',
  destroyer: 'Эсминец',
  dreadnought: 'Дредноут',
  fighter: 'Истребитель',
  frigate: 'Фрегат',
  guard_ship: 'Сторожевой корабль',
  heavy_cruiser: 'Тяжёлый крейсер',
  light_cruiser: 'Лёгкий крейсер',
  ship: 'Корабль',
  submarine: 'Подводная лодка',
  submarine_attention: 'Внимание, подлодка',
  torpedo_bomber: 'Торпедоносец',
};

const N_OFFICER = {
  air_target_destroyed: 'Воздушная цель уничтожена',
  cellar_hit: 'Попадание в погреб боезапаса',
  collision_threat: 'Угроза столкновения',
  depth_max: 'Предельная глубина',
  got_critical_damage: 'Критическое повреждение',
  got_critical_engine_damage: 'Критическое повреждение двигателя',
  hit_fire: 'Попадание, пожар',
  hit: 'Попадание',
  missile_launch_detected: 'Обнаружен пуск ракеты',
  on_target: 'По цели',
  ship_under_attack: 'Корабль под атакой',
  shot_on_target: 'Точно в цель',
  shot_over: 'Перелёт',
  shot_short: 'Недолёт',
  submarine_destroyed: 'Подводная лодка уничтожена',
  submarine_hit: 'Подводная лодка поражена',
  target_covered: 'Цель накрыта',
  target_destroyed: 'Цель уничтожена',
  target_off: 'Цель упущена',
  target_sink: 'Цель тонет',
  torpedo_hit: 'Торпеда попала',
  we_are_target: 'Мы — цель',
  yes: 'Есть!',
  zrk_fire: 'Огонь ЗРК',
  acoustic_report: 'Акустический доклад',
  adjacent_compartments_flooded: 'Затоплены соседние отсеки',
  air: 'Воздух',
  aircraft: 'Самолёт',
  aircraft_large: 'Самолёт (крупный)',
  aircraft_medium: 'Самолёт (средний)',
  aircraft_small: 'Самолёт (малый)',
  approaching: 'Приближается',
  attack_aircraft: 'Атака самолёта',
  backward: 'Назад',
  battlecruiser: 'Линейный крейсер',
  battleship: 'Линкор',
  boat: 'Катер',
  bomber: 'Бомбардировщик',
  carrier: 'Авианосец',
  compartment_flooded: 'Отсек затоплен',
  critical_low_flotation: 'Критически низкая плавучесть',
  critical_roll_to_port: 'Критический крен на левый борт',
  critical_roll_to_starboard: 'Критический крен на правый борт',
  depth_change: 'Изменение глубины',
  depth_periscope_report: 'Доклад о глубине по перископу',
  destroyer: 'Эсминец',
  dreadnought: 'Дредноут',
  fighter: 'Истребитель',
  forward: 'Вперёд',
  frigate: 'Фрегат',
  got_damage: 'Получено повреждение',
  got_rudder_damage: 'Рулевое управление повреждено',
  got_serious_damage: 'Серьёзное повреждение',
  guard_ship: 'Сторожевой корабль',
  heavy_cruiser: 'Тяжёлый крейсер',
  left: 'Влево',
  light_cruiser: 'Лёгкий крейсер',
  load_aa: 'Зарядить зенитный',
  load_ap: 'Зарядить бронебойный',
  load_frag: 'Зарядить осколочный',
  load_he: 'Зарядить фугасный',
  'load_he-early': 'Зарядить фугасный (ранний взрыватель)',
  'load_he-late': 'Зарядить фугасный (замедленный взрыватель)',
  'load_he-late_b': 'Зарядить фугасный (замедл., Б)',
  load_sap: 'Зарядить полубронебойный',
  load_special: 'Зарядить специальный',
  low_depth: 'Малая глубина',
  low_flotation: 'Низкая плавучесть',
  periscope: 'Перископ',
  radar_report: 'Радарный доклад',
  radio_room_report: 'Доклад радиорубки',
  right: 'Вправо',
  rightd: 'Вправо',
  roll_to_port: 'Крен на левый борт',
  roll_to_starboard: 'Крен на правый борт',
  several_compartments_flooded: 'Затоплено несколько отсеков',
  ship: 'Корабль',
  ship_stranded: 'Корабль на мели',
  sonar_report: 'Гидролокационный доклад',
  submarine: 'Подводная лодка',
  supportPlane_down: 'Самолёт поддержки сбит',
  supportPlane_lost: 'Самолёт поддержки потерян',
  torpedo_bomber: 'Торпедоносец',
  torpedo_noise: 'Шум торпеды',
};

const N_SAILOR = {
  cellar_hit: 'Попадание в погреб боезапаса',
  command_post_fire: 'Пожар в командном пункте',
  missile_out: 'Ракета вышла',
  rudder_left_full_report: 'Руль лево на борт (доклад)',
  rudder_right_full_report: 'Руль право на борт (доклад)',
  ship_torpedo_away: 'Торпеда вышла',
  cellars_fire: 'Пожар в погребах боезапаса',
  compartment_water: 'Вода в отсеке',
  engine_fire: 'Пожар в двигательном отсеке',
  mines_ahead: 'Мины впереди',
  got_engine_damage: 'Повреждение двигателя',
  rudder_left_report: 'Руль влево',
  rudder_right_report: 'Руль вправо',
  rudder_straight_report: 'Руль прямо',
  waterline_breach: 'Пробоина у ватерлинии',
  submarine_torpedo_away: 'Торпеда вышла',
  aircraft: 'Самолёт',
  aircraft_large: 'Самолёт (крупный)',
  aircraft_medium: 'Самолёт (средний)',
  aircraft_small: 'Самолёт (малый)',
  attack_aircraft: 'Атака самолёта',
  backward: 'Назад',
  battlecruiser: 'Линейный крейсер',
  battleship: 'Линкор',
  boat: 'Катер',
  bomber: 'Бомбардировщик',
  carrier: 'Авианосец',
  destroyer: 'Эсминец',
  dreadnought: 'Дредноут',
  fighter: 'Истребитель',
  forward: 'Вперёд',
  frigate: 'Фрегат',
  guard_ship: 'Сторожевой корабль',
  heavy_cruiser: 'Тяжёлый крейсер',
  left: 'Влево',
  light_cruiser: 'Лёгкий крейсер',
  periscope: 'Перископ',
  right: 'Вправо',
  rightd: 'Вправо',
  ship: 'Корабль',
  submarine: 'Подводная лодка',
  torpedo_bomber: 'Торпедоносец',
};

const NAVAL_DICTS = { commander: N_COMMANDER, officer: N_OFFICER, sailor: N_SAILOR };

function navalRestLabel(role, rest) {
  const dict = NAVAL_DICTS[role] || {};
  if (dict[rest]) return dict[rest];
  // distance/angle/depth/bearing callouts
  let m;
  if ((m = rest.match(/^angle_(\d+)$/))) return `Угол ${m[1]}°`;
  if ((m = rest.match(/^angle_(\d+)_(\d+)$/))) return `Угол ${m[1]}° (повтор ${m[2]})`;
  if ((m = rest.match(/^depth_(\d+)(m|ft)$/)))
    return `Глубина ${m[1]} ${m[2] === 'm' ? 'м' : 'футов'}`;
  if ((m = rest.match(/^depth_(\d+)(m|ft)_(\d+)$/)))
    return `Глубина ${m[1]} ${m[2] === 'm' ? 'м' : 'футов'} (повтор ${m[3]})`;
  if ((m = rest.match(/^(\d+)_(m|yd)$/)))
    return `Дистанция ${m[1]} ${m[2] === 'm' ? 'м' : 'ярдов'}`;
  if ((m = rest.match(/^(\d+)_(m|yd)_(\d+)$/)))
    return `Дистанция ${m[1]} ${m[2] === 'm' ? 'м' : 'ярдов'} (повтор ${m[3]})`;
  if ((m = rest.match(/^bearing_(\d+)$/))) return `Пеленг ${m[1]}°`;
  if ((m = rest.match(/^acoustic_report_(\d+)$/))) return `Акустический доклад ${m[1]}`;
  if ((m = rest.match(/^bearingv(\d+)$/))) return `Пеленг (вариант ${m[1]})`;
  if ((m = rest.match(/^ship_(\d+)$/))) return `Корабль ${m[1]}`;
  // repeating callouts like sailor_aircraft_1, sailor_battleship_2, sailor_waterline_breach_1
  if ((m = rest.match(/^(.+)_(\d+)$/))) {
    const inner = navalRestLabel(role, m[1]);
    if (inner) return `${inner} (повтор ${m[2]})`;
  }
  return null;
}

export function navalLabel(base) {
  const c = base.replace(/^voice_message_/, '');
  const roleNames = { commander: 'Командир', officer: 'Офицер', sailor: 'Матрос' };
  for (const role of ['commander', 'officer', 'sailor']) {
    if (c === role) return roleNames[role];
    if (c.startsWith(role + '_')) {
      const rest = c.slice(role.length + 1);
      const t = navalRestLabel(role, rest);
      if (t) return `${roleNames[role]}: ${t}`;
      return `${roleNames[role]}: ${humanize(rest)}`;
    }
  }
  return humanize(c);
}

// ---------------------------------------------------------------- chat

const CHAT = {
  aircraft_damaged: 'Самолёт повреждён',
  aircraft_destroyed: 'Самолёт уничтожен',
  attack_position: 'Атака позиции',
  bailout: 'Покинуть самолёт',
  bomb_failure: 'Бомба не попала',
  bomb_success: 'Бомба попала',
  damaged_aa: 'Зенитка повреждена',
  damaged_engine: 'Двигатель повреждён',
  damaged_oil: 'Маслосистема повреждена',
  damaged_pilot: 'Пилот ранен',
  damaged_water: 'Охлаждение повреждено',
  enemy_detected: 'Обнаружен противник',
  left_wing: 'Левое крыло',
  near_waypoint: 'Около контрольной точки',
  on_fire: 'Горим!',
  player_friendly_fire: 'Огонь по своим!',
  player_killed_ally: 'Убит союзник',
  player_killed_enemy: 'Уничтожен противник',
  right_wing: 'Правое крыло',
  searchlite: 'Поисковой прожектор',
  tank_damaged: 'Танк повреждён',
  trick: 'Манёвр',
};

export function chatLabel(base) {
  if (CHAT[base]) return CHAT[base];
  const m = base.match(/^chat_(\d+)_r(\d+)$/);
  if (m) return `Реплика чата ${m[1]} (r${m[2]})`;
  return humanize(base);
}

export function humanize(s) {
  const out = String(s)
    .replace(/_/g, ' ')
    .replace(/\b([a-z])/g, (x) => x.toUpperCase());
  return out || String(s);
}

// ------------------------------------------------ dialogs (campaign / tutorial / streaks)

const STREAK = {
  streak_voiceover_double_kill: 'Двойное убийство',
  streak_voiceover_first_blood: 'Первая кровь',
  streak_voiceover_global_avenge_friendly: 'Месть за союзника',
  streak_voiceover_global_avenge_self: 'Месть обидчику',
  streak_voiceover_marks_killed_plane_10_ranks_higher: 'Сбит самолёт на 10 рангов выше',
  streak_voiceover_marks_killed_plane_15_ranks_higher: 'Сбит самолёт на 15 рангов выше',
  streak_voiceover_marks_killed_plane_20_ranks_higher: 'Сбит самолёт на 20 рангов выше',
  streak_voiceover_multi_kill: 'Мульти-убийство',
  streak_voiceover_squad_assist: 'Помощь отряду',
  streak_voiceover_squad_kill: 'Убийство в отряде',
  streak_voiceover_tank_sniper_shot: 'Снайперский выстрел',
  streak_voiceover_triple_kill: 'Тройное убийство',
  critical_hit: 'Критическое попадание',
  double_kill: 'Двойное убийство',
  triple_kill: 'Тройное убийство',
  godlike: 'Божественно!',
};

const DIALOG_TOKENS = {
  a: '', the: '', of: '', to: '', on: '', in: '', and: '',
  tank: 'танк', arcade: 'аркада', realistic: 'реалистичный', intro: 'вступление',
  gears: 'передачи', movement: 'движение', map: 'карта', explanation: 'объяснение',
  cursors: 'управление', first: 'первая', second: 'вторая', third: 'третья', target: 'цель',
  toggle: 'переключить', view: 'вид', zoom: 'приближение', crosshairs: 'прицел',
  about: 'об экипаже', crew: 'экипаж', fire: 'огонь', xray: 'рентген',
  commander: 'командир', loader: 'заряжающий', driver: 'механик-водитель', gunner: 'наводчик',
  hit: 'попадание', killed: 'уничтожена', camera: 'камера', start: 'старт',
  part: 'часть', dlg: 'диалог', dialog: 'диалог', ph: 'фраза', debriefing: 'разбор',
  mission: 'миссия', att: 'атака', fly: 'полёт', def: 'оборона', land: 'посадка',
  takeoff: 'взлёт', landing: 'посадка', cover: 'прикрытие', evac: 'эвакуация',
  flight: 'полёт', bombing: 'бомбометание', groundattack: 'штурмовка', gattack: 'штурмовка',
  waypointfly: 'полёт по точкам', takeOff: 'взлёт', take_off: 'взлёт',
  assault: 'штурмовка', fighter: 'истребитель', bomber: 'бомбардировщик',
  main: 'основное', wait: 'ожидание', rescue: 'спасение', storm: 'шторм',
  tactical: 'тактика', torpedo: 'торпеда', night: 'ночь', raid: 'налёт',
  inf: 'пехота', ground: 'наземка', airfield: 'аэродром', hydroplane: 'гидроплан',
  cv: 'авианосец', m: 'миссия', mo: 'задача', d: 'диалог', sbd: 'SBD',
};

function dialogRu(rest, numMap = {}) {
  return String(rest)
    .split(/[_-]+/)
    .filter(Boolean)
    .map((w) => {
      if (numMap[w.toLowerCase()]) return numMap[w.toLowerCase()];
      const m = w.match(/^([A-Za-z]+?)(\d+)$/);
      const word = m ? m[1] : w;
      const num = m ? String(parseInt(m[2], 10)) : '';
      const tr = DIALOG_TOKENS[word] ?? DIALOG_TOKENS[word.toLowerCase()];
      return (tr !== undefined ? tr : word) + (num ? ' ' + num : '');
    })
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const VR_MISSIONS = {
  malta: 'Мальта', rheinland: 'Рейнланд', hurtgen: 'Хюртген', alps: 'Альпы',
  fjords: 'Фьорды', bulge: 'Арденны', normandy: 'Нормандия', berlin: 'Берлин',
  sicily: 'Сицилия', ruhr: 'Рур', survival: 'Выживание',
};

const CAMPAIGNS = [
  [/^(coral_mis|cors?_mission|mb_coS)/i, 'Коралловое море'],
  [/^(wake_?mis|wakeIs_mission|wakeis_mission|mb_wakeIs)/i, 'Уэйк'],
  [/^(jpn_midway|us_midway|midway_)/i, 'Мидуэй'],
  [/^(us_gc|jpn_gc|guadal_|us_guadalcanal|jpn_guadalcanal|mb_(jpn|us)_guadalcanal)/i, 'Гуадалканал'],
  [/^(hon_|mb_hon)/i, 'Гонолулу'],
];

export function dialogsLabel(name) {
  let m;
  if (STREAK[name]) return STREAK[name];
  if ((m = name.match(/^(critical_hit|double_kill|triple_kill|godlike)(?:[-_]\d+)?$/)))
    return STREAK[m[1]];
  if (name.startsWith('streak_voiceover_')) return 'Серия: ' + humanize(name.slice(17));
  if (name.startsWith('player_chat_')) {
    const rest = name.replace(/^player_chat_/, '').replace(/_v\d+(_\d+)?$/, '');
    return 'Радио: ' + dialogRu(rest);
  }
  if (/^tutorial/i.test(name)) {
    if ((m = name.match(/^tutorial_tank_(arcade|realistic)_?(\d+)_([A-Za-z0-9_]+)$/i))) {
      const mode = m[1].toLowerCase() === 'arcade' ? 'аркада' : 'реалистичный';
      const txt = dialogRu(m[3].replace(/(\D)\d+$/, '$1 $&').replace(/([A-Za-z])(\d+)$/, '$1 $2'));
      return `Обучение (танк, ${mode}): ${txt} [${m[2]}]`.replace(/\s+/g, ' ');
    }
    if ((m = name.match(/^tutorial_?([AB])_(.+?)(?:_([A-Za-z]{2}))?(?:_p(\d+))?$/))) {
      const kind = m[1] === 'A' ? 'танк' : 'авиация';
      const txt = dialogRu(m[2]);
      return `Обучение (${kind}): ${txt}${m[4] ? ` (ч. ${parseInt(m[4], 10)})` : ''}`;
    }
    return 'Обучение: ' + dialogRu(name.replace(/^tutorial_?/i, ''));
  }
  if ((m = name.match(/^vr_hc_western_([a-z]+)_(.+?)(?:_p(\d+))?$/i))) {
    const mission = VR_MISSIONS[m[1].toLowerCase()] || m[1];
    const part = m[2].replace(/_/g, ' ');
    const box = m[3] ? ` (ч. ${parseInt(m[3], 10)})` : '';
    return `Кампания «${mission}»: ${part}${box}`;
  }
  for (const [re, title] of CAMPAIGNS) {
    if ((m = name.match(re))) {
      const rest = name.slice(m[0].length).replace(/^_+/, '');
      const txt = dialogRu(rest);
      return txt ? `Кампания «${title}»: ${txt}` : `Кампания «${title}»`;
    }
  }
  if (/^(spaceday_start|spaceday_end|ship_team|sample_|danbounces)/i.test(name)) {
    return 'Прочее: ' + dialogRu(name);
  }
  return 'Кампания: ' + dialogRu(name);
}

// ---------------------------------------------------------------- infantry

const NARRATOR = {
  capture_gm_ally: 'Точка захвачена союзниками',
  capture_gm_enemy: 'Точка захвачена противником',
  leave_area_warn: 'Покиньте зону боевых действий',
  mission_complete: 'Задание выполнено',
  mission_fail: 'Задание провалено',
  mission_start_add: 'Задание началось',
  point_capturing_ally: 'Союзники захватывают точку',
  point_capturing_enemy: 'Противник захватывает точку',
  point_capturing_player: 'Вы захватываете точку',
  tickets_lead_continue_ally: 'Союзники удерживают преимущество',
  tickets_lead_continue_enemy: 'Противник удерживает преимущество',
  tickets_lead_start_ally: 'Союзники вышли вперёд',
  tickets_lead_start_enemy: 'Противник вышел вперёд',
  tickets_lead_zone_ally: 'Союзники удерживают зону',
  tickets_lead_zone_enemy: 'Противник удерживает зону',
};

const INF = {
  order_accept: 'Приказ принят',
  qm_accept: 'Приказ принят',
  qm_decline: 'Отказ от приказа',
  qm_well_done: 'Отличная работа',
  need_help: 'Нужна помощь',
  molotov_throw: 'Бросок коктейля Молотова',
  grenade_throw: 'Бросок гранаты',
  sniper_warning_behind: 'Снайпер сзади',
  squad_member_killed: 'Боец отряда убит',
  enemy_warning_ahead: 'Противник впереди',
  low_ammo: 'Мало патронов',
  last_shot: 'Последний выстрел',
  melee_attack: 'Атака в ближнем бою',
  hit: 'Ранен',
  hit_interior: 'Попадание (внутри)',
  death: 'Смерть',
  downed: 'Тяжело ранен',
  burning: 'Горит',
  bodyfall: 'Падение',
  breathin: 'Вдох',
  breath_cough: 'Кашель',
  breath_out_heavy: 'Тяжёлый выдох',
  breath_fall: 'Дыхание после падения',
  breath_aim_off: 'Сбитое дыхание',
};

export function infantryLabel(base) {
  let m;
  if ((m = base.match(/^(?:loc_)?vo_narrator_(?:mc_|en_|ru_)?(.+?)(?:_\d+)?$/i))) {
    const key = m[1].replace(/_\d+$/, '');
    if (NARRATOR[key]) return 'Диктор: ' + NARRATOR[key];
    return 'Диктор: ' + humanize(key);
  }
  if ((m = base.match(/^mc_(player_)?(.+)$/))) {
    return `Боец${m[1] ? ' (игрок)' : ''}: ${INF[m[2]] || humanize(m[2])}`;
  }
  if ((m = base.match(/^as_(player|enemy)_(.+)$/))) {
    return `Солдат (${m[1] === 'player' ? 'свой' : 'противник'}): ${INF[m[2]] || humanize(m[2])}`;
  }
  return INF[base] || humanize(base);
}

export function labelFor(cat, base) {
  if (cat === 'ground') return groundLabel(base);
  if (cat === 'common') return commonLabel(base);
  if (cat === 'naval') return navalLabel(base);
  if (cat === 'chat') return chatLabel(base);
  if (cat === 'dialogs') return dialogsLabel(base);
  if (cat === 'infantry') return infantryLabel(base);
  return humanize(base);
}

/** Extra search tokens: transliteration of Russian label so "ogon" finds "Огонь". */
const TRANSLIT = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};
export function translit(s) {
  let out = '';
  for (const ch of String(s).toLowerCase()) {
    const lc = ch.toLowerCase();
    out += lc in TRANSLIT ? TRANSLIT[lc] : ch;
  }
  return out;
}
