export const mockNodes = [
  {
    id: 'n1',
    name: 'AquaNode #42 (Школа №12)',
    coordinates: [44.5, 33.5], // Leaflet uses [lat, lng] array
    status: 'active',
    lastUpdate: '5 мин назад',
    currentData: {
      temperature: 18.5,
      salinity: 35.2,
      ph: 8.1,
      dissolvedOxygen: 7.4
    },
    history: [
      { name: 'Пн', temperature: 18.2, salinity: 35.1 },
      { name: 'Вт', temperature: 18.3, salinity: 35.2 },
      { name: 'Ср', temperature: 18.4, salinity: 35.2 },
      { name: 'Чт', temperature: 18.6, salinity: 35.3 },
      { name: 'Пт', temperature: 18.5, salinity: 35.2 },
      { name: 'Сб', temperature: 18.5, salinity: 35.2 },
      { name: 'Вс', temperature: 18.4, salinity: 35.1 },
    ]
  },
  {
    id: 'n2',
    name: 'AquaNode #17 (Морской Лицей)',
    coordinates: [44.52, 33.53],
    status: 'active',
    lastUpdate: '12 мин назад',
    currentData: {
      temperature: 19.1,
      salinity: 34.8,
      ph: 8.0,
      dissolvedOxygen: 7.1
    },
    history: [
      { name: 'Пн', temperature: 19.0, salinity: 34.7 },
      { name: 'Вт', temperature: 19.2, salinity: 34.8 },
      { name: 'Ср', temperature: 19.1, salinity: 34.8 },
      { name: 'Чт', temperature: 18.9, salinity: 34.9 },
      { name: 'Пт', temperature: 19.0, salinity: 34.8 },
      { name: 'Сб', temperature: 19.1, salinity: 34.7 },
      { name: 'Вс', temperature: 19.1, salinity: 34.8 },
    ]
  }
];

export const tutorialSteps = [
  {
    id: 'step1',
    title: 'Сборка корпуса',
    description: 'Соедините ПВХ-трубу с заглушками, убедитесь в наличии резиновых уплотнителей для герметичности.',
    completed: true,
  },
  {
    id: 'step2',
    title: 'Подключение LoRa SX1278',
    description: 'Подключите модуль связи к микроконтроллеру по схеме SPI (MISO, MOSI, SCK, NSS).',
    completed: false,
  },
  {
    id: 'step3',
    title: 'Калибровка датчиков',
    description: 'Опустите сенсор pH в буферный раствор (pH 7.0) и нажмите кнопку калибровки в приложении.',
    completed: false,
  },
  {
    id: 'step4',
    title: 'Спуск на воду',
    description: 'Закрепите буй на якоре или причале, убедитесь, что солнечная панель смотрит вверх.',
    completed: false,
  }
];
