import React from 'react';
import { Droplet, Thermometer, Activity, Wind } from 'lucide-react';

const iconMap = {
  temperature: <Thermometer size={20} className="text-secondary" />,
  salinity: <Droplet size={20} className="text-secondary" />,
  ph: <Activity size={20} className="text-secondary" />,
  dissolvedOxygen: <Wind size={20} className="text-secondary" />
};

const labelMap = {
  temperature: 'Температура',
  salinity: 'Соленость',
  ph: 'Уровень pH',
  dissolvedOxygen: 'Кислород'
};

const unitMap = {
  temperature: '°C',
  salinity: '‰',
  ph: '',
  dissolvedOxygen: 'мг/л'
};

export default function StatCard({ type, value }) {
  return (
    <div className="stat-card">
      <div className="stat-header">
        {iconMap[type]}
        <span>{labelMap[type]}</span>
      </div>
      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        <span className="stat-unit">{unitMap[type]}</span>
      </div>
    </div>
  );
}
