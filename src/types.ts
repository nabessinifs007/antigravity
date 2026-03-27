export type PlayerColor = 'red' | 'white';
export type PointType = 'M' | 'K' | 'D' | 'T' | 'H'; // 面, 小手, 胴, 突き, 反則(Hansoku)による1本

export type MatchResult = 'red_win' | 'white_win' | 'draw' | 'none';

export interface MatchData {
  id: string;
  redPlayerName: string;
  whitePlayerName: string;
  redPoints: PointType[];
  whitePoints: PointType[];
  redPenalties: number;
  whitePenalties: number;
  result: MatchResult;
  isFinished: boolean;
}

export interface PositionData {
  id: string;
  name: string; // 例: "先鋒", "次鋒", "中堅", "副将", "大将"
  match: MatchData;
}

export interface TeamMatchData {
  id: string;
  redTeamName: string;
  whiteTeamName: string;
  positions: PositionData[];
  currentPositionIndex: number;
  result: MatchResult;
  isFinished: boolean;
  redWins: number;
  whiteWins: number;
  redTotalPoints: number;
  whiteTotalPoints: number;
}

export interface CourtData {
  id: string;
  name: string;
  matchMode: 'individual' | 'team' | 'none';
  individualMatch: MatchData | null;
  teamMatch: TeamMatchData | null;
}

export interface Player {
  id: string;
  name: string;
  affiliation?: string; // 所属
}

export interface Team {
  id: string;
  name: string;
}

export interface AppState {
  courts: CourtData[];
  activeCourtId: string | null;
  players: Player[];
  teams: Team[];
}
