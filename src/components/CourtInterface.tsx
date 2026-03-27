import { useState } from 'react';
import { useKendo } from '../store/KendoContext';
import type { MatchData, PlayerColor, PointType } from '../types';

export function MatchSetup({ courtId }: { courtId: string }) {
  const { state, dispatch } = useKendo();
  const [mode, setMode] = useState<'individual' | 'team' | null>(null);

  const [redName, setRedName] = useState('');
  const [whiteName, setWhiteName] = useState('');

  const [redTeam, setRedTeam] = useState('');
  const [whiteTeam, setWhiteTeam] = useState('');
  const [positions, setPositions] = useState(['先鋒', '次鋒', '中堅', '副将', '大将']);

  if (!mode) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <button onClick={() => setMode('individual')} style={{ padding: 24, background: 'var(--surface-hover)', borderRadius: 16, fontSize: '1.2rem', fontWeight: 'bold' }}>
          個人戦を登録
        </button>
        <button onClick={() => setMode('team')} style={{ padding: 24, background: 'var(--surface-hover)', borderRadius: 16, fontSize: '1.2rem', fontWeight: 'bold' }}>
          団体戦を登録
        </button>
      </div>
    );
  }

  if (mode === 'individual') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h3 style={{ margin: 0 }}>個人戦 設定</h3>
        <input list="players-list" placeholder="赤の選手名" value={redName} onChange={e => setRedName(e.target.value)} style={{ padding: 16, borderRadius: 8, border: 'none', fontSize: '1.1rem' }} />
        <input list="players-list" placeholder="白の選手名" value={whiteName} onChange={e => setWhiteName(e.target.value)} style={{ padding: 16, borderRadius: 8, border: 'none', fontSize: '1.1rem' }} />
        <datalist id="players-list">
          {state.players?.map(p => <option key={p.id} value={p.name} />)}
        </datalist>
        <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
           <button onClick={() => setMode(null)} style={{ flex: 1, padding: 16, background: 'var(--surface-hover)', borderRadius: 8 }}>戻る</button>
           <button onClick={() => dispatch({ type: 'START_INDIVIDUAL_MATCH', payload: { courtId, redPlayerName: redName || '赤', whitePlayerName: whiteName || '白' }})} style={{ flex: 2, padding: 16, background: 'var(--primary)', borderRadius: 8, fontWeight: 'bold' }}>
             試合開始
           </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h3 style={{ margin: 0 }}>団体戦 設定</h3>
      <div style={{ display: 'flex', gap: 8 }}>
        <input list="teams-list" placeholder="赤チーム名" value={redTeam} onChange={e => setRedTeam(e.target.value)} style={{ flex: 1, width: '100%', padding: 16, borderRadius: 8, border: 'none', fontSize: '1.1rem' }} />
        <input list="teams-list" placeholder="白チーム名" value={whiteTeam} onChange={e => setWhiteTeam(e.target.value)} style={{ flex: 1, width: '100%', padding: 16, borderRadius: 8, border: 'none', fontSize: '1.1rem' }} />
        <datalist id="teams-list">
          {state.teams?.map(t => <option key={t.id} value={t.name} />)}
        </datalist>
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 'bold' }}>ポジション ({positions.length}人制)</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setPositions(p => p.slice(0, -1))} style={{ padding: '8px 16px', background: 'var(--surface-hover)', borderRadius: 4 }}>- 減</button>
            <button onClick={() => setPositions(p => [...p, '追加枠'])} style={{ padding: '8px 16px', background: 'var(--surface-hover)', borderRadius: 4 }}>+ 増</button>
          </div>
        </div>
        {positions.map((pos, idx) => (
          <input key={idx} value={pos} onChange={e => {
            const newPos = [...positions];
            newPos[idx] = e.target.value;
            setPositions(newPos);
          }} style={{ width: '100%', padding: 12, marginBottom: 8, borderRadius: 8, border: 'none', background: 'var(--surface-hover)', color: 'white' }} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
         <button onClick={() => setMode(null)} style={{ flex: 1, padding: 16, background: 'var(--surface-hover)', borderRadius: 8 }}>戻る</button>
         <button onClick={() => dispatch({ type: 'START_TEAM_MATCH', payload: { courtId, redTeamName: redTeam || '赤チーム', whiteTeamName: whiteTeam || '白チーム', positions }})} style={{ flex: 2, padding: 16, background: 'var(--primary)', borderRadius: 8, fontWeight: 'bold' }}>
           試合開始
         </button>
      </div>
    </div>
  );
}

export function ScoreBoard({ match }: { match: MatchData }) {
  const redPoints = match.redPoints || [];
  const whitePoints = match.whitePoints || [];

  const renderPoints = (points: PointType[]) => {
    return (
      <div style={{ display: 'flex', gap: 8, fontSize: '2rem', fontWeight: 'bold', height: 60, alignItems: 'center', justifyContent: 'center' }}>
        {points.length === 0 && <span style={{ opacity: 0.2 }}>-</span>}
        {points.map((p, i) => (
          <span key={i} style={{ color: p === 'H' ? 'var(--accent-red)' : 'inherit', background: 'rgba(0,0,0,0.1)', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8 }}>{p}</span>
        ))}
      </div>
    );
  };

  const renderPenalties = (color: PlayerColor) => {
    const p = color === 'red' ? (match.redPenalties || 0) : (match.whitePenalties || 0);
    return (
      <div style={{ fontSize: '1.2rem', color: color === 'red' ? '#991b1b' : 'var(--accent-red)', fontWeight: 'bold' }}>
        {p > 0 ? `▲ ${p}` : ''}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden', height: 180, boxShadow: '0 4px 20px rgba(0,0,0,0.5)', width: '100%' }}>
      {/* RED SIDE */}
      <div style={{ flex: 1, background: 'var(--red-player-bg)', color: 'var(--red-player-text)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 8px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 8, left: 12 }}>{renderPenalties('red')}</div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          {renderPoints(redPoints)}
        </div>
        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', textAlign: 'center', wordBreak: 'break-all' }}>{match.redPlayerName || '赤'}</div>
        {match.result === 'red_win' && <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center', background: 'var(--primary)', color: 'white', padding: 4, fontWeight: 'bold' }}>勝者</div>}
      </div>
      
      {/* Center Divider */}
      <div style={{ width: 4, background: 'var(--surface)' }} />
      
      {/* WHITE SIDE */}
      <div style={{ flex: 1, background: 'var(--white-player-bg)', color: 'var(--white-player-text)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 8px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 8, right: 12 }}>{renderPenalties('white')}</div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          {renderPoints(whitePoints)}
        </div>
        <div style={{ fontSize: '1.4rem', fontWeight: 'bold', textAlign: 'center', wordBreak: 'break-all' }}>{match.whitePlayerName || '白'}</div>
        {match.result === 'white_win' && <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center', background: 'var(--primary)', color: 'white', padding: 4, fontWeight: 'bold' }}>勝者</div>}
      </div>
    </div>
  );
}

const POINTS: { label: string, val: PointType }[] = [
  { label: '面', val: 'M' },
  { label: '小手', val: 'K' },
  { label: '胴', val: 'D' },
  { label: '突き', val: 'T' },
];

export function ControlButtons({ courtId, color, disabled }: { courtId: string, color: PlayerColor, disabled: boolean }) {
  const { dispatch } = useKendo();
  const bg = color === 'red' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(226, 232, 240, 0.15)';
  const fontColor = color === 'red' ? '#fca5a5' : '#e2e8f0';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: 12, background: bg, borderRadius: 12, opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? 'none' : 'auto' }}>
       {POINTS.map(p => (
         <button key={p.val} onClick={() => dispatch({ type: 'ADD_POINT', payload: { courtId, color, pointType: p.val }})}
           style={{ padding: '16px 0', fontSize: '1.5rem', fontWeight: 'bold', background: 'var(--surface-hover)', borderRadius: 8, color: fontColor }}>
           {p.label}
         </button>
       ))}
       <button onClick={() => dispatch({ type: 'ADD_PENALTY', payload: { courtId, color }})}
         style={{ gridColumn: 'span 2', padding: 12, fontSize: '1.2rem', fontWeight: 'bold', background: 'var(--surface-hover)', borderRadius: 8, color: 'var(--accent-red)', border: '2px solid var(--accent-red)' }}>
         反則 (▲)
       </button>
       <button onClick={() => dispatch({ type: 'REVOKE_POINT', payload: { courtId, color }})}
         style={{ padding: 12, fontSize: '1rem', background: 'transparent', border: '1px solid var(--surface-hover)', borderRadius: 8 }}>
         技 取消
       </button>
       <button onClick={() => dispatch({ type: 'REVOKE_PENALTY', payload: { courtId, color }})}
         style={{ padding: 12, fontSize: '1rem', background: 'transparent', border: '1px solid var(--accent-red)', borderRadius: 8, color: 'var(--accent-red)' }}>
         反則 取消
       </button>
    </div>
  );
}
