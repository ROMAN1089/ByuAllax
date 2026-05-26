import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockNodes } from '../data/mockData';
import StatCard from '../components/StatCard';

export default function NodeDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const node = mockNodes.find(n => n.id === id);

  if (!node) {
    return <div style={{ padding: '20px' }}>Буй не найден</div>;
  }

  return (
    <div className="animate-slide-up" style={{ paddingBottom: '20px' }}>
      <div className="premium-header" style={{ display: 'flex', alignItems: 'center' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ background: 'none', border: 'none', color: 'white', marginRight: '16px', cursor: 'pointer', display: 'flex' }}
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 style={{ fontSize: '20px', margin: 0 }}>{node.name}</h2>
          <p className="text-accent" style={{ fontSize: '14px', margin: '4px 0 0 0' }}>
            Обновлено: {node.lastUpdate} • {node.status === 'active' ? 'Активен' : 'Не в сети'}
          </p>
        </div>
      </div>

      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <StatCard type="temperature" value={node.currentData.temperature} />
          <StatCard type="salinity" value={node.currentData.salinity} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <StatCard type="ph" value={node.currentData.ph} />
          <StatCard type="dissolvedOxygen" value={node.currentData.dissolvedOxygen} />
        </div>

        <div style={{ backgroundColor: 'var(--surface)', borderRadius: '16px', padding: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px', color: 'var(--text)' }}>Динамика температуры</h3>
          <div style={{ width: '100%', height: '220px' }}>
            <ResponsiveContainer>
              <LineChart data={node.history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                <YAxis domain={['dataMin - 0.2', 'dataMax + 0.2']} axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '4px' }}
                />
                <Line type="monotone" dataKey="temperature" name="Температура (°C)" stroke="var(--secondary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--secondary)', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ 
          backgroundColor: 'rgba(56, 189, 248, 0.1)', 
          padding: '16px', 
          borderRadius: '12px', 
          marginTop: '20px', 
          borderLeft: '4px solid var(--secondary)' 
        }}>
          <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>Инфраструктура школы</h4>
          <p style={{ color: 'var(--text)', fontSize: '14px', lineHeight: '1.5' }}>
            Этот узел обслуживается учениками 8-9 классов в рамках программы STEM-образования. Данные передаются по протоколу LoRa.
          </p>
        </div>
      </div>
    </div>
  );
}
