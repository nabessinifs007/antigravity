import { useState } from 'react';
import { useKendo } from './store/KendoContext';
import { Home, List, Users, Edit2, Trash2 } from 'lucide-react';
import { MatchSetup, ScoreBoard, ControlButtons } from './components/CourtInterface';
import { Roster } from './components/Roster';

function Dashboard({ onSelectCourt }: { onSelectCourt: () => void }) {
  const { state, dispatch } = useKendo();
  
  return (
    <div className="dashboard">
      <h2 style={{ fontSize: '1.4rem', marginBottom: 20 }}>試合場（コート）一覧</h2>
      {state.courts.map(court => (
        <div key={court.id} style={{ display: 'flex', marginBottom: 16, background: court.id === state.activeCourtId ? 'var(--primary)' : 'var(--surface)', borderRadius: 12, overflow: 'hidden' }}>
          <button 
            onClick={() => {
              dispatch({ type: 'SELECT_COURT', payload: { id: court.id } });
              onSelectCourt();
            }}
            style={{ 
              flex: 1,
              padding: 24, 
              background: 'transparent',
              fontSize: '1.2rem',
              textAlign: 'left',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontWeight: 'bold' }}>{court.name}</span>
            <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              {court.matchMode === 'none' ? '待機中' : court.matchMode === 'individual' ? '個人戦 進行中' : '団体戦 進行中'}
            </span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', paddingRight: 16, gap: 12 }}>
            <button onClick={(e) => {
              e.stopPropagation();
              const newName = prompt('試合場の新しい名前', court.name);
              if (newName) dispatch({ type: 'UPDATE_COURT', payload: { id: court.id, name: newName }});
            }} style={{ padding: 10, background: 'rgba(255,255,255,0.1)', borderRadius: 8 }}>
              <Edit2 size={20} />
            </button>
            <button onClick={(e) => {
              e.stopPropagation();
              if (confirm(`${court.name}を削除してよろしいですか？`)) {
                dispatch({ type: 'DELETE_COURT', payload: { id: court.id }});
              }
            }} style={{ padding: 10, background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', borderRadius: 8 }}>
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
      <button 
        style={{ width: '100%', padding: 20, background: 'var(--surface-hover)', borderRadius: 12, fontSize: '1.1rem', marginTop: 16 }}
        onClick={() => {
          const name = prompt('新しい試合場の名前（例: 第2試合場）');
          if (name) dispatch({ type: 'CREATE_COURT', payload: { name }});
        }}
      >
        + 新しい試合場を追加
      </button>
    </div>
  );
}

function CourtView() {
  const { state, dispatch } = useKendo();
  const courts = state.courts || [];
  const activeCourt = courts.find(c => c.id === state.activeCourtId);
  
  if (!activeCourt) return <div>試合場が選択されていません</div>;
  
  if (activeCourt.matchMode === 'none') {
    return (
      <div className="court-view">
        <h2 style={{ fontSize: '1.4rem', marginBottom: 20 }}>{activeCourt.name}</h2>
        <MatchSetup courtId={activeCourt.id} />
      </div>
    );
  }

  const isTeam = activeCourt.matchMode === 'team' && activeCourt.teamMatch;
  const match = isTeam 
    ? activeCourt.teamMatch!.positions[activeCourt.teamMatch!.currentPositionIndex].match 
    : activeCourt.individualMatch;

  if (!match) return null;

  return (
    <div className="court-view" style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: 60 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: '1.4rem', margin: 0 }}>{activeCourt.name}</h2>
        {isTeam && (
          <div style={{ background: 'var(--surface)', padding: '6px 12px', borderRadius: 16, fontSize: '0.9rem', textAlign: 'right' }}>
            <div style={{ opacity: 0.8 }}>{activeCourt.teamMatch!.redTeamName} v {activeCourt.teamMatch!.whiteTeamName}</div>
            <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
              {activeCourt.teamMatch!.positions[activeCourt.teamMatch!.currentPositionIndex].name}戦
            </div>
          </div>
        )}
      </div>

      {isTeam && (
        <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--surface-hover)', padding: '8px 16px', borderRadius: 8, marginBottom: 16, fontSize: '0.9rem', fontWeight: 'bold' }}>
          <div style={{ color: '#fca5a5' }}>赤 勝:{activeCourt.teamMatch!.redWins} 本:{activeCourt.teamMatch!.redTotalPoints}</div>
          <div style={{ color: '#e2e8f0' }}>白 勝:{activeCourt.teamMatch!.whiteWins} 本:{activeCourt.teamMatch!.whiteTotalPoints}</div>
        </div>
      )}

      <ScoreBoard match={match} />

      {match.isFinished && (
        <div style={{ marginTop: 16, padding: 12, background: 'var(--primary)', color: 'white', borderRadius: 8, textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
          {match.result === 'draw' ? '引き分け' : match.result === 'red_win' ? '赤の勝ち' : '白の勝ち'}
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <div style={{ flex: 1 }}>
          <ControlButtons courtId={activeCourt.id} color="red" disabled={match.isFinished} />
        </div>
        <div style={{ flex: 1 }}>
          <ControlButtons courtId={activeCourt.id} color="white" disabled={match.isFinished} />
        </div>
      </div>

      <div style={{ marginTop: 24, display: 'flex', gap: 12, flexDirection: 'column' }}>
        {match.isFinished && isTeam && activeCourt.teamMatch!.currentPositionIndex < activeCourt.teamMatch!.positions.length - 1 && (
          <button onClick={() => dispatch({ type: 'NEXT_POSITION', payload: { courtId: activeCourt.id }})}
            style={{ padding: 20, background: 'var(--primary)', borderRadius: 12, fontSize: '1.2rem', fontWeight: 'bold' }}>
            次の対戦へ
          </button>
        )}
        
        {match.isFinished && (!isTeam || activeCourt.teamMatch!.currentPositionIndex === activeCourt.teamMatch!.positions.length - 1) && (
          <button onClick={() => {
              if (isTeam) {
                 dispatch({ type: 'FINISH_TEAM_MATCH', payload: { courtId: activeCourt.id }});
                 alert('団体戦終了! \n赤: ' + (activeCourt.teamMatch?.result === 'red_win' ? 'Winner' : '') + '\n白: ' + (activeCourt.teamMatch?.result === 'white_win' ? 'Winner' : ''));
              } else {
                 alert('試合終了!');
              }
            }}
            style={{ padding: 20, background: 'var(--primary)', borderRadius: 12, fontSize: '1.2rem', fontWeight: 'bold' }}>
            最終結果を確定
          </button>
        )}
        
        <button onClick={() => {
            if (confirm('このコートの試合記録を終了し、新しい設定に戻しますか？')) {
               dispatch({ type: 'RESET_COURT', payload: { courtId: activeCourt.id }});
            }
          }}
          style={{ padding: 16, border: '2px solid var(--surface-hover)', background: 'transparent', borderRadius: 12, fontWeight: 'bold' }}>
          試合場をリセット (初期化)
        </button>
      </div>
    </div>
  );
}

function App() {
  const { state } = useKendo();
  const [view, setView] = useState<'dashboard' | 'court' | 'roster'>('dashboard');

  return (
    <div className="app-container">
      <header style={{ padding: '16px 20px', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-hover)'}}>
        <h1 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 800, letterSpacing: '0.05em' }}>剣道AIレコード</h1>
        {view === 'court' && (
          <span style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary)'}}>
            {state.courts.find(c => c.id === state.activeCourtId)?.name}
          </span>
        )}
      </header>

      <main className="main-content">
        {view === 'dashboard' ? <Dashboard onSelectCourt={() => setView('court')} /> : 
         view === 'roster' ? <Roster /> : <CourtView />}
      </main>

      <nav style={{ display: 'flex', background: 'var(--surface)', borderTop: '1px solid var(--surface-hover)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <button 
          style={{ flex: 1, padding: '16px 0', opacity: view === 'dashboard' ? 1 : 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
          onClick={() => setView('dashboard')}
        >
          <Home size={24} />
          <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>一覧</span>
        </button>
        <button 
          style={{ flex: 1, padding: '16px 0', opacity: view === 'court' ? 1 : 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
          onClick={() => setView('court')}
        >
          <List size={24} />
          <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>試合・記録</span>
        </button>
        <button 
          style={{ flex: 1, padding: '16px 0', opacity: view === 'roster' ? 1 : 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
          onClick={() => setView('roster')}
        >
          <Users size={24} />
          <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>名簿</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
