export interface BetCreate {
  name: string;
  stake: number;
  odds: number;
  image?: string | null;

}

export interface BetUpdate {
  id: string;
  actualWin: number | null;
  result: number;
  image?: number[] | null | undefined;  // ← Cambiar a number[]

}

export interface BetResponse {
  id: string;
  name: string;
  stake: number;
  odds: number;
  potentialWin: number;
  actualWin?: number | null;
  result: BetResult;
   image?: string | null; // 👈 ahora es string base64, no number[]
}

export interface BetSummary {
  id: string;
  name: string;
  stake: number;
  odds: number;
  result: BetResult;
  actualWin?: number | null;
  profitLoss: number;
}

export enum BetResult {
  Pending = 0,
  Won = 1,
  Lost = 2,
  Push = 3,
  CashOut = 4
}

// Mapeo para mostrar textos amigables
export const BetResultLabel: { [key in BetResult]: string } = {
  [BetResult.Pending]: 'Pendiente',
  [BetResult.Won]: 'Ganada',
  [BetResult.Lost]: 'Perdida',
  [BetResult.Push]: 'Empate',
  [BetResult.CashOut]: 'Cash Out'
};

// Colores para cada estado
export const BetResultColor: { [key in BetResult]: string } = {
  [BetResult.Pending]: 'warning',
  [BetResult.Won]: 'success',
  [BetResult.Lost]: 'danger',
  [BetResult.Push]: 'info',
  [BetResult.CashOut]: 'primary'
};

// Utilidad para calcular ganancia potencial
export function calculatePotentialWin(stake: number, odds: number): number {
  return stake * odds - stake;
}

// Utilidad para calcular profit/loss
export function calculateProfitLoss(bet: BetResponse): number {
  if (bet.result === BetResult.Won && bet.actualWin) {
    return bet.actualWin - bet.stake;
  } else if (bet.result === BetResult.Lost) {
    return -bet.stake;
  } else if (bet.result === BetResult.CashOut && bet.actualWin) {
    return bet.actualWin - bet.stake;
  }
  return 0;
}


export interface Bet {
  Id: number;
  name: string;
  stake: number;
  odds: number;
  result: number; // 1: ganada, 0: perdida, -1: pendiente
  potentialWin?: number;
  actualWin?: number;
}