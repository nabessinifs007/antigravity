import { useState } from 'react';
import { useKendo } from '../store/KendoContext';
import { Trash2, Edit2, Plus } from 'lucide-react';

export function Roster() {
  const { state, dispatch } = useKendo();
  const [tab, setTab] = useState<'players' | 'teams'>('players');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAffiliation, setEditAffiliation] = useState('');

  const handleAddPlayer = () => {
    const name = prompt('選手名を入力してください');
    if (!name) return;
    const affiliation = prompt('所属（学校名・道場名など）を入力してください（任意）') || undefined;
    dispatch({ type: 'ADD_PLAYER', payload: { name, affiliation } });
  };

  const handleAddTeam = () => {
    const name = prompt('チーム名を入力してください');
    if (!name) return;
    dispatch({ type: 'ADD_TEAM', payload: { name } });
  };

  const startEditPlayer = (p: any) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditAffiliation(p.affiliation || '');
  };

  const startEditTeam = (t: any) => {
    setEditingId(t.id);
    setEditName(t.name);
  };

  const saveEditPlayer = () => {
    if (editingId && editName) {
      dispatch({ type: 'UPDATE_PLAYER', payload: { id: editingId, name: editName, affiliation: editAffiliation || undefined } });
    }
    setEditingId(null);
  };

  const saveEditTeam = () => {
    if (editingId && editName) {
      dispatch({ type: 'UPDATE_TEAM', payload: { id: editingId, name: editName } });
    }
    setEditingId(null);
  };

  return (
    <div style={{ padding: '0 20px', paddingBottom: 80 }}>
      <h2 style={{ fontSize: '1.4rem', marginBottom: 20 }}>名簿管理</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <button 
          onClick={() => setTab('players')}
          style={{ flex: 1, padding: 12, borderRadius: 8, background: tab === 'players' ? 'var(--primary)' : 'var(--surface)', fontWeight: 'bold' }}
        >選手</button>
        <button 
          onClick={() => setTab('teams')}
          style={{ flex: 1, padding: 12, borderRadius: 8, background: tab === 'teams' ? 'var(--primary)' : 'var(--surface)', fontWeight: 'bold' }}
        >チーム</button>
      </div>

      {tab === 'players' && (
        <div>
          <button onClick={handleAddPlayer} style={{ width: '100%', padding: 16, background: 'var(--surface-hover)', borderRadius: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Plus size={20} /> 新しい選手を追加
          </button>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {state.players?.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', padding: 16, borderRadius: 8 }}>
                {editingId === p.id ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, marginRight: 16 }}>
                    <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="選手名" style={{ padding: 12, borderRadius: 4, border: 'none', background: 'var(--bg-color)', color: 'white' }} />
                    <input value={editAffiliation} onChange={e => setEditAffiliation(e.target.value)} placeholder="所属（任意）" style={{ padding: 12, borderRadius: 4, border: 'none', background: 'var(--bg-color)', color: 'white' }} />
                    <div style={{ display: 'flex', gap: 8 }}>
                       <button onClick={saveEditPlayer} style={{ flex: 1, background: 'var(--primary)', padding: 12, borderRadius: 4, fontWeight: 'bold' }}>保存</button>
                       <button onClick={() => setEditingId(null)} style={{ flex: 1, background: 'var(--surface-hover)', padding: 12, borderRadius: 4 }}>キャンセル</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{p.name}</div>
                      {p.affiliation && <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>{p.affiliation}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <button onClick={() => startEditPlayer(p)} style={{ padding: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 8 }}><Edit2 size={20} /></button>
                      <button onClick={() => { if(confirm('本当に削除しますか？')) dispatch({ type: 'DELETE_PLAYER', payload: { id: p.id }}) }} style={{ padding: 8, background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', borderRadius: 8 }}><Trash2 size={20} /></button>
                    </div>
                  </>
                )}
              </div>
            ))}
            {(!state.players || state.players.length === 0) && (
              <div style={{ textAlign: 'center', padding: 20, opacity: 0.5 }}>登録されている選手はいません</div>
            )}
          </div>
        </div>
      )}

      {tab === 'teams' && (
        <div>
           <button onClick={handleAddTeam} style={{ width: '100%', padding: 16, background: 'var(--surface-hover)', borderRadius: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Plus size={20} /> 新しいチームを追加
          </button>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {state.teams?.map(t => (
              <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', padding: 16, borderRadius: 8 }}>
                {editingId === t.id ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, marginRight: 16 }}>
                    <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="チーム名" style={{ padding: 12, borderRadius: 4, border: 'none', background: 'var(--bg-color)', color: 'white' }} />
                    <div style={{ display: 'flex', gap: 8 }}>
                       <button onClick={saveEditTeam} style={{ flex: 1, background: 'var(--primary)', padding: 12, borderRadius: 4, fontWeight: 'bold' }}>保存</button>
                       <button onClick={() => setEditingId(null)} style={{ flex: 1, background: 'var(--surface-hover)', padding: 12, borderRadius: 4 }}>キャンセル</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{t.name}</div>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <button onClick={() => startEditTeam(t)} style={{ padding: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 8 }}><Edit2 size={20} /></button>
                      <button onClick={() => { if(confirm('本当に削除しますか？')) dispatch({ type: 'DELETE_TEAM', payload: { id: t.id }}) }} style={{ padding: 8, background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', borderRadius: 8 }}><Trash2 size={20} /></button>
                    </div>
                  </>
                )}
              </div>
            ))}
            {(!state.teams || state.teams.length === 0) && (
              <div style={{ textAlign: 'center', padding: 20, opacity: 0.5 }}>登録されているチームはありません</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
