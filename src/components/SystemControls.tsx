import { useMutation } from '@apollo/client';
import { Power, PowerOff, RefreshCw } from 'lucide-react';
import { ENABLE_BOARD, DISABLE_BOARD, RESET_BOARD } from '../api/graphql';

interface SystemControlsProps {
  relayBoardEnabled: boolean;
}

export function SystemControls({ relayBoardEnabled }: SystemControlsProps) {
  const [enableBoard, { loading: loadingEnable }] = useMutation(ENABLE_BOARD, { refetchQueries: ['GetStatus'] });
  const [disableBoard, { loading: loadingDisable }] = useMutation(DISABLE_BOARD, { refetchQueries: ['GetStatus'] });
  const [resetBoard, { loading: loadingReset }] = useMutation(RESET_BOARD, { refetchQueries: ['GetStatus'] });

  const loading = loadingEnable || loadingDisable || loadingReset;

  const handleEnable = async () => {
    if (!window.confirm("Are you sure you want to ENABLE the system?")) return;
    try { await enableBoard(); } catch (e) { alert(e); }
  };

  const handleDisable = async () => {
    if (!window.confirm("Are you sure you want to DISABLE the system?")) return;
    try { await disableBoard(); } catch (e) { alert(e); }
  };

  const handleReset = async () => {
    if (!window.confirm("Are you sure you want to RESET all active zones?")) return;
    try { await resetBoard(); } catch (e) { alert(e); }
  };

  return (
    <div className="system-controls">
      {relayBoardEnabled ? (
        <button onClick={handleDisable} disabled={loading} className="btn-danger">
          <PowerOff size={20} />
          Disable System
        </button>
      ) : (
        <button onClick={handleEnable} disabled={loading} className="btn-success">
          <Power size={20} />
          Enable System
        </button>
      )}
      
      <button onClick={handleReset} disabled={loading} className="btn-danger">
        <RefreshCw size={20} />
        Stop All Zones
      </button>
    </div>
  );
}
