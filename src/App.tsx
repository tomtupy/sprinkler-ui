import { useQuery } from '@apollo/client';
import { ShieldAlert, RefreshCw, Droplets } from 'lucide-react';
import { GET_STATUS } from './api/graphql';
import { ZoneCard } from './components/ZoneCard';
import { SystemControls } from './components/SystemControls';

interface ZoneStatus {
  zone: number;
  state: 'ON' | 'OFF' | 'UNKNOWN';
  elapsedOnSecs: number | null;
  requestedOnMins: number | null;
}

interface StatusData {
  getStatus: {
    zoneList: ZoneStatus[];
    relayBoardEnabled: boolean;
  };
}

function App() {
  const { data, loading, error, refetch } = useQuery<StatusData>(GET_STATUS, {
    pollInterval: 2000, // Poll every 2 seconds for live updates
    fetchPolicy: 'network-only'
  });

  if (error) {
    return (
      <div className="app-container" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <ShieldAlert size={64} color="var(--status-off)" style={{ marginBottom: '1rem' }} />
        <h2>Connection Error</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Could not connect to the sprinkler controller.
        </p>
        <button onClick={() => refetch()} className="btn-success">
          <RefreshCw size={18} /> Retry Connection
        </button>
      </div>
    );
  }

  const status = data?.getStatus;
  const isEnabled = status?.relayBoardEnabled ?? false;

  return (
    <div className="app-container">
      <header className="header">
        <Droplets size={48} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
        <h1>Sprinkler Control</h1>
        <p>
          System Status: {' '}
          {loading && !status ? (
            <span style={{ color: 'var(--status-unknown)' }}>Connecting...</span>
          ) : isEnabled ? (
            <span style={{ color: 'var(--status-on)', fontWeight: 'bold' }}>ONLINE & ENABLED</span>
          ) : (
            <span style={{ color: 'var(--status-off)', fontWeight: 'bold' }}>DISABLED</span>
          )}
        </p>
      </header>

      {status && (
        <>
          <div className="zones-grid">
            {status.zoneList.map((zone) => (
              <ZoneCard 
                key={zone.zone}
                zone={zone.zone}
                state={zone.state}
                elapsedOnSecs={zone.elapsedOnSecs ?? undefined}
                requestedOnMins={zone.requestedOnMins ?? undefined}
                relayBoardEnabled={isEnabled}
              />
            ))}
          </div>

          <SystemControls relayBoardEnabled={isEnabled} />
        </>
      )}
    </div>
  );
}

export default App;
