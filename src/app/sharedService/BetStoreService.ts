// bet-store.service.ts

import { Injectable, inject, signal } from "@angular/core";
import { BetResponse } from "../../Models/models";
import { BetServiceService } from "../services/bet-service.service";


@Injectable({ providedIn: 'root' })
export class BetStoreService {
  private api = inject(BetServiceService);

  private betsSignal = signal<BetResponse[]>([]);
  bets = this.betsSignal.asReadonly();



 setBets(bets: BetResponse[]) {
    this.betsSignal.set(bets);
  }

addBet(newBet: BetResponse) {
    this.betsSignal.update(bets => [...bets, newBet]);
  }

updateBetInStore(updatedBet: BetResponse) {
    this.betsSignal.update(bets =>
      bets.map(b => b.id === updatedBet.id ? updatedBet : b)
    );
  }
}
