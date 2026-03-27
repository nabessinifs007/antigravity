import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode, Dispatch } from 'react';
import { ref, onValue, set } from 'firebase/database';
import { database } from '../firebase';
import type { AppState, CourtData, MatchData, PointType, PlayerColor, MatchResult, TeamMatchData, Player, Team } from '../types';

export type Action = 
  | { type: 'CREATE_COURT'; payload: { name: string } }
  | { type: 'UPDATE_COURT'; payload: { id: string, name: string } }
  | { type: 'DELETE_COURT'; payload: { id: string } }
  | { type: 'SELECT_COURT'; payload: { id: string } }
  | { type: 'START_INDIVIDUAL_MATCH'; payload: { courtId: string, redPlayerName: string, whitePlayerName: string } }
  | { type: 'START_TEAM_MATCH'; payload: { courtId: string, redTeamName: string, whiteTeamName: string, positions: string[] } }
  | { type: 'ADD_POINT'; payload: { courtId: string, color: PlayerColor, pointType: PointType } }
  | { type: 'ADD_PENALTY'; payload: { courtId: string, color: PlayerColor } }
  | { type: 'REVOKE_POINT'; payload: { courtId: string, color: PlayerColor } }
  | { type: 'REVOKE_PENALTY'; payload: { courtId: string, color: PlayerColor } }
  | { type: 'FINISH_MATCH'; payload: { courtId: string, result: MatchResult } }
  | { type: 'NEXT_POSITION'; payload: { courtId: string } }
  | { type: 'FINISH_TEAM_MATCH'; payload: { courtId: string } }
  | { type: 'RESET_COURT'; payload: { courtId: string } }
  | { type: 'ADD_PLAYER'; payload: { name: string, affiliation?: string } }
  | { type: 'UPDATE_PLAYER'; payload: { id: string, name: string, affiliation?: string } }
  | { type: 'DELETE_PLAYER'; payload: { id: string } }
  | { type: 'ADD_TEAM'; payload: { name: string } }
  | { type: 'UPDATE_TEAM'; payload: { id: string, name: string } }
  | { type: 'DELETE_TEAM'; payload: { id: string } };

const getInitialState = (): AppState => {
  try {
    const saved = localStorage.getItem('kendo_app_state_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.players) parsed.players = [];
      if (!parsed.teams) parsed.teams = [];
      return parsed;
    }
  } catch (e) {
    console.warn('Failed to parse local storage data');
  }
  return {
    courts: [{
      id: 'court-1',
      name: '第1試合場',
      matchMode: 'none',
      individualMatch: null,
      teamMatch: null,
    }],
    activeCourtId: 'court-1',
    players: [],
    teams: []
  };
};

const clone = <T,>(obj: T): T => JSON.parse(JSON.stringify(obj));

function kendoReducer(state: AppState, action: Action): AppState {
  const newState = clone(state);
  
  if (action.type === 'SELECT_COURT') {
    newState.activeCourtId = action.payload.id;
    return newState;
  }
  if (action.type === 'CREATE_COURT') {
    const newCourt: CourtData = {
      id: crypto.randomUUID(),
      name: action.payload.name,
      matchMode: 'none',
      individualMatch: null,
      teamMatch: null
    };
    newState.courts.push(newCourt);
    newState.activeCourtId = newCourt.id;
    return newState;
  }
  if (action.type === 'UPDATE_COURT') {
    const target = newState.courts.find(c => c.id === action.payload.id);
    if (target) target.name = action.payload.name;
    return newState;
  }
  if (action.type === 'DELETE_COURT') {
    newState.courts = newState.courts.filter(c => c.id !== action.payload.id);
    if (newState.activeCourtId === action.payload.id) {
       newState.activeCourtId = newState.courts.length > 0 ? newState.courts[0].id : null;
    }
    return newState;
  }
  
  if (action.type === 'ADD_PLAYER') {
    newState.players.push({ id: crypto.randomUUID(), name: action.payload.name, affiliation: action.payload.affiliation });
    return newState;
  }
  if (action.type === 'UPDATE_PLAYER') {
    const target = newState.players.find(p => p.id === action.payload.id);
    if (target) {
      target.name = action.payload.name;
      target.affiliation = action.payload.affiliation;
    }
    return newState;
  }
  if (action.type === 'DELETE_PLAYER') {
    newState.players = newState.players.filter(p => p.id !== action.payload.id);
    return newState;
  }

  if (action.type === 'ADD_TEAM') {
    newState.teams.push({ id: crypto.randomUUID(), name: action.payload.name });
    return newState;
  }
  if (action.type === 'UPDATE_TEAM') {
    const target = newState.teams.find(t => t.id === action.payload.id);
    if (target) {
      target.name = action.payload.name;
    }
    return newState;
  }
  if (action.type === 'DELETE_TEAM') {
    newState.teams = newState.teams.filter(t => t.id !== action.payload.id);
    return newState;
  }

  const court = newState.courts.find(c => c.id === action.payload.courtId);
  if (!court) return state;

  const getActiveMatch = (): MatchData | null => {
    if (court.matchMode === 'individual') return court.individualMatch;
    if (court.matchMode === 'team' && court.teamMatch) {
      return court.teamMatch.positions[court.teamMatch.currentPositionIndex].match;
    }
    return null;
  };

  switch (action.type) {
    case 'START_INDIVIDUAL_MATCH': {
      court.matchMode = 'individual';
      court.individualMatch = {
        id: crypto.randomUUID(),
        redPlayerName: action.payload.redPlayerName,
        whitePlayerName: action.payload.whitePlayerName,
        redPoints: [],
        whitePoints: [],
        redPenalties: 0,
        whitePenalties: 0,
        result: 'none',
        isFinished: false
      };
      court.teamMatch = null;
      break;
    }
    case 'START_TEAM_MATCH': {
      court.matchMode = 'team';
      court.individualMatch = null;
      court.teamMatch = {
        id: crypto.randomUUID(),
        redTeamName: action.payload.redTeamName,
        whiteTeamName: action.payload.whiteTeamName,
        positions: action.payload.positions.map(posName => ({
          id: crypto.randomUUID(),
          name: posName,
          match: {
            id: crypto.randomUUID(),
            redPlayerName: '',
            whitePlayerName: '',
            redPoints: [],
            whitePoints: [],
            redPenalties: 0,
            whitePenalties: 0,
            result: 'none',
            isFinished: false
          }
        })),
        currentPositionIndex: 0,
        result: 'none',
        isFinished: false,
        redWins: 0,
        whiteWins: 0,
        redTotalPoints: 0,
        whiteTotalPoints: 0
      };
      break;
    }
    case 'ADD_POINT': {
      const match = getActiveMatch();
      if (match && !match.isFinished) {
        if (!match.redPoints) match.redPoints = [];
        if (!match.whitePoints) match.whitePoints = [];
        if (action.payload.color === 'red') match.redPoints.push(action.payload.pointType);
        else match.whitePoints.push(action.payload.pointType);
        checkMatchResult(match);
      }
      break;
    }
    case 'ADD_PENALTY': {
      const match = getActiveMatch();
      if (match && !match.isFinished) {
        if (!match.redPoints) match.redPoints = [];
        if (!match.whitePoints) match.whitePoints = [];
        if (action.payload.color === 'red') {
          match.redPenalties = (match.redPenalties || 0) + 1;
          if (match.redPenalties % 2 === 0) match.whitePoints.push('H');
        } else {
          match.whitePenalties = (match.whitePenalties || 0) + 1;
          if (match.whitePenalties % 2 === 0) match.redPoints.push('H');
        }
        checkMatchResult(match);
      }
      break;
    }
    case 'REVOKE_POINT': {
      const match = getActiveMatch();
      if (match && !match.isFinished) {
        if (!match.redPoints) match.redPoints = [];
        if (!match.whitePoints) match.whitePoints = [];
        if (action.payload.color === 'red') match.redPoints.pop();
        else match.whitePoints.pop();
        match.result = 'none'; // 勝敗を取り消す
      }
      break;
    }
    case 'REVOKE_PENALTY': {
      const match = getActiveMatch();
      if (match && !match.isFinished) {
        if (!match.redPoints) match.redPoints = [];
        if (!match.whitePoints) match.whitePoints = [];
        if (action.payload.color === 'red' && (match.redPenalties || 0) > 0) {
          if (match.redPenalties % 2 === 0) match.whitePoints.pop();
          match.redPenalties--;
        } else if (action.payload.color === 'white' && (match.whitePenalties || 0) > 0) {
          if (match.whitePenalties % 2 === 0) match.redPoints.pop();
          match.whitePenalties--;
        }
        match.result = 'none';
      }
      break;
    }
    case 'FINISH_MATCH': {
      const match = getActiveMatch();
      if (match && !match.isFinished) {
        match.result = action.payload.result;
        match.isFinished = true;
        if (court.matchMode === 'team' && court.teamMatch) {
          updateTeamScore(court.teamMatch);
        }
      }
      break;
    }
    case 'NEXT_POSITION': {
      if (court.matchMode === 'team' && court.teamMatch) {
        if (court.teamMatch.currentPositionIndex < court.teamMatch.positions.length - 1) {
          court.teamMatch.currentPositionIndex++;
        }
      }
      break;
    }
    case 'FINISH_TEAM_MATCH': {
      if (court.matchMode === 'team' && court.teamMatch) {
        court.teamMatch.isFinished = true;
        if (court.teamMatch.redWins > court.teamMatch.whiteWins) {
          court.teamMatch.result = 'red_win';
        } else if (court.teamMatch.whiteWins > court.teamMatch.redWins) {
          court.teamMatch.result = 'white_win';
        } else {
          // 勝者数が同じ場合は本数で判定
          if (court.teamMatch.redTotalPoints > court.teamMatch.whiteTotalPoints) court.teamMatch.result = 'red_win';
          else if (court.teamMatch.whiteTotalPoints > court.teamMatch.redTotalPoints) court.teamMatch.result = 'white_win';
          else court.teamMatch.result = 'draw';
        }
      }
      break;
    }
    case 'RESET_COURT': {
      court.matchMode = 'none';
      court.individualMatch = null;
      court.teamMatch = null;
      break;
    }
  }

  return newState;
}

function checkMatchResult(match: MatchData) {
  const rPoints = match.redPoints || [];
  const wPoints = match.whitePoints || [];
  if (rPoints.length >= 2) {
    match.result = 'red_win';
    match.isFinished = true;
  } else if (wPoints.length >= 2) {
    match.result = 'white_win';
    match.isFinished = true;
  }
}

function updateTeamScore(team: TeamMatchData) {
  let rWins = 0, wWins = 0, rPts = 0, wPts = 0;
  if (!team.positions) return;
  team.positions.forEach(pos => {
    if (pos.match.result === 'red_win') rWins++;
    if (pos.match.result === 'white_win') wWins++;
    rPts += (pos.match.redPoints || []).length;
    wPts += (pos.match.whitePoints || []).length;
  });
  team.redWins = rWins;
  team.whiteWins = wWins;
  team.redTotalPoints = rPts;
  team.whiteTotalPoints = wPts;
}

const KendoContext = createContext<{
  state: AppState;
  dispatch: Dispatch<Action>;
} | null>(null);

export const KendoProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(getInitialState());

  // Firebaseからの変更を監視してローカルステートを更新する
  useEffect(() => {
    const appStateRef = ref(database, 'kendo_match_state');
    const unsubscribe = onValue(appStateRef, (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        if (!data.courts) data.courts = [];
        if (!data.players) data.players = [];
        if (!data.teams) data.teams = [];
        setState(data);
        try {
          localStorage.setItem('kendo_app_state_v1', JSON.stringify(data));
        } catch(e) {}
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Dispatch関数：Reducerで計算した新状態をローカルおよびFirebaseに反映させる
  const dispatch = (action: Action) => {
    const newState = kendoReducer(state, action);
    setState(newState); // 即時UI反映用
    set(ref(database, 'kendo_match_state'), newState).catch((err: any) => {
      console.warn("Firebase sync failed:", err);
    });
  };

  return (
    <KendoContext.Provider value={{ state, dispatch }}>
      {children}
    </KendoContext.Provider>
  );
};

export const useKendo = () => {
  const context = useContext(KendoContext);
  if (!context) throw new Error('useKendo must be used within KendoProvider');
  return context;
};
