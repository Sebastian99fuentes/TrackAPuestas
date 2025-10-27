import { Component, effect, inject, input, OnInit, computed, signal  } from '@angular/core';
import { BetTitleComponent } from "./bet-title/bet-title.component";
import { Bet, BetResponse, BetUpdate } from '../../Models/models';
import { BetServiceService } from '../services/bet-service.service';
import { toSignal } from '@angular/core/rxjs-interop'; 
import {DecimalPipe} from '@angular/common';
import { BetStoreService } from '../sharedService/BetStoreService';


@Component({
  selector: 'app-bet-card',
  standalone: true,
  imports: [
    BetTitleComponent,
  DecimalPipe,
  
],
  templateUrl: './bet-card.component.html',
  styleUrl: './bet-card.component.scss'
})
export class BetCardComponent  implements OnInit{


  private apiService = inject(BetServiceService);
  private BetStoreService = inject(BetStoreService);

  //   bets = signal<BetResponse[]>([]);

  //   constructor() {
  //     this.apiService.getAllBets().subscribe(bets => {
  //   this.BetStoreService.setBets(bets);
  //   });
  
  //   }
  //     loadBets() {
  //   this.apiService.getAllBets().subscribe(bets => this.bets.set(bets));
  // }

  bets = this.BetStoreService.bets; 

constructor() {
 
  this.apiService.getAllBets().subscribe(bets => {
    this.BetStoreService.setBets(bets);
  });
}

update(id: string) {
  const bet = this.bets().find(b => b.id === id)!;
  
  const updated: BetUpdate = {
    id: bet.id,
    actualWin: bet.stake * bet.odds,
    result: 1
    // 🔥 No incluyas image, name, etc.
  };

  this.apiService.updateBet(updated).subscribe(res => {
    this.BetStoreService.updateBetInStore({
      ...bet,
      result: 1,
      actualWin: updated.actualWin
    });
  });
}


  lose(id: string) {
const bet = this.bets().find(b => b.id === id);
    if (!bet) return;

    const actualWin = bet.stake * bet.odds;
    const updatedBet: BetUpdate = {
      id: bet.id,
      actualWin: actualWin,
      result: 2, 
    };

    this.apiService.updateBet(updatedBet).subscribe((updatedBetResponse) =>
       {

        this.BetStoreService.updateBetInStore(updatedBetResponse);
      //    this.bets.update(bets =>
      //  bets.map(b => b.id === updatedBetResponse.id ? updatedBetResponse : b)
      //  );
    });

  }

 
  

  totalBets = computed(() => this.bets().length); 

  wonBets = computed(() => 
    this.bets().filter(bet => bet.result === 1).length
    
  );

   winRate = computed(() => 
    this.totalBets() > 0 ? (this.wonBets() / this.totalBets()) * 100 : 0
  );


totalProfit = computed(() =>
    this.bets()
      .filter(bet => bet.result === 1)
      .reduce((sum, bet) => sum + (bet.actualWin || 1), 1) -
    this.bets().reduce((sum, bet) => sum + bet.stake, 1)
  );
  

  ngOnInit() {
    
  }


arrayBufferToBase64(byteArray: number[]): string {
   if (!byteArray) return '';
  let binary = '';
  const bytes = new Uint8Array(byteArray);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary); // convierte a base64
}

  

 }

