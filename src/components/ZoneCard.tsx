import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { Play, Timer, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import { RUN_ZONE } from '../api/graphql';

interface ZoneCardProps {
  zone: number;
  state: 'ON' | 'OFF' | 'UNKNOWN';
  elapsedOnSecs?: number;
  requestedOnMins?: number;
  relayBoardEnabled: boolean;
}

export function ZoneCard({ zone, state, elapsedOnSecs, requestedOnMins, relayBoardEnabled }: ZoneCardProps) {
  const [duration, setDuration] = useState<string>('5');
  const [runZone, { loading }] = useMutation(RUN_ZONE);

  const handleRun = async () => {
    const mins = parseInt(duration, 10);
    if (!mins || mins <= 0 || mins > 60) {
      alert("Please enter a valid duration (1-60 mins)");
      return;
    }
    
    try {
      await runZone({ 
        variables: { zone, durationMins: mins },
        refetchQueries: ['GetStatus']
      });
    } catch (e: any) {
      alert(`Error running zone: ${e.message}`);
    }
  };

  const getStatusIcon = () => {
    if (state === 'ON') return <CheckCircle size={16} />;
    if (state === 'OFF') return <XCircle size={16} />;
    return <HelpCircle size={16} />;
  };

  const isRunning = state === 'ON';

  return (
    <div className="card">
      <div className="zone-header">
        <div className="zone-title">Zone {zone}</div>
        <div className={`status-badge status-${state.toLowerCase()}`}>
          {getStatusIcon()} {state}
        </div>
      </div>
      
      {isRunning ? (
        <div className="timer-display">
          <Timer size={24} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          {elapsedOnSecs !== undefined ? Math.floor(elapsedOnSecs / 60) : 0}:
          {((elapsedOnSecs !== undefined ? elapsedOnSecs : 0) % 60).toString().padStart(2, '0')} 
          <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}> / {requestedOnMins}m</span>
        </div>
      ) : (
        <div className="zone-controls">
          <input 
            type="number" 
            min="1" 
            max="60" 
            value={duration} 
            onChange={(e) => setDuration(e.target.value)} 
            disabled={!relayBoardEnabled || loading}
            placeholder="Mins"
          />
          <button 
            onClick={handleRun} 
            disabled={!relayBoardEnabled || loading}
            className="btn-success"
          >
            <Play size={18} />
            Run
          </button>
        </div>
      )}
    </div>
  );
}
