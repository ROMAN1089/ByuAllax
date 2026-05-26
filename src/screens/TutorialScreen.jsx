import React, { useState } from 'react';
import { tutorialSteps } from '../data/mockData';
import { CheckCircle2, Circle } from 'lucide-react';

export default function TutorialScreen() {
  const [steps, setSteps] = useState(tutorialSteps);

  const toggleStep = (id) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    ));
  };

  const completedCount = steps.filter(s => s.completed).length;
  const progress = (completedCount / steps.length) * 100;

  return (
    <div className="animate-slide-up">
      <div className="premium-header">
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Академия AquaNode</h1>
        <p className="text-secondary" style={{ fontSize: '16px', marginBottom: '24px' }}>Собери свой первый буй за 4 шага</p>
        
        <div style={{ marginTop: '10px' }}>
          <div style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, backgroundColor: 'var(--accent)', transition: 'width 0.3s ease' }} />
          </div>
          <p style={{ color: 'white', fontSize: '12px', marginTop: '8px', textAlign: 'right' }}>
            {Math.round(progress)}% завершено
          </p>
        </div>
      </div>

      <div style={{ padding: '16px' }}>
        {steps.map((step, index) => (
          <div 
            key={step.id}
            onClick={() => toggleStep(step.id)}
            style={{
              backgroundColor: step.completed ? '#F0FDF4' : 'var(--surface)',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              border: `1px solid ${step.completed ? 'var(--accent)' : 'var(--border)'}`,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  backgroundColor: step.completed ? 'var(--accent)' : 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 'bold', fontSize: '14px', marginRight: '12px'
                }}>
                  {index + 1}
                </div>
                <h3 style={{ fontSize: '18px', margin: 0, color: 'var(--text)' }}>{step.title}</h3>
              </div>
              {step.completed ? <CheckCircle2 color="var(--accent)" size={28} /> : <Circle color="var(--border)" size={28} />}
            </div>
            <p style={{ color: 'var(--text-light)', marginLeft: '40px', fontSize: '14px', lineHeight: '1.5' }}>
              {step.description}
            </p>
          </div>
        ))}

        <div style={{
          marginTop: '16px', padding: '20px',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          borderRadius: '16px', border: '1px dashed var(--warning)'
        }}>
          <h4 style={{ color: 'var(--warning)', marginBottom: '8px' }}>Открытая документация</h4>
          <p style={{ color: 'var(--text)', fontSize: '14px', lineHeight: '1.5' }}>
            Все схемы, прошивка и инструкции по сборке опубликованы в открытом доступе (Open Source). Вы не нарушаете никаких лицензий!
          </p>
        </div>
      </div>
    </div>
  );
}
