import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { Bet, BetCreate, calculatePotentialWin } from '../../Models/models';
import { BetServiceService } from '../services/bet-service.service';
import { FormsModule } from '@angular/forms';
import { BetStoreService } from '../sharedService/BetStoreService';
@Component({
  selector: 'app-bet-create',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './bet-create.component.html',
  styleUrl: './bet-create.component.scss'
})
export class BetCreateComponent {

  private store = inject(BetStoreService);
  private betService = inject(BetServiceService);

  @Output()
  betCreated = new EventEmitter<void>();
    potentialWin = 0;
    submitting = false;
  
  selectedFile: File | undefined;


  bet: BetCreate = {
    name: '',
    stake: 0,
    odds: 0,
    
  };


   onFileSelected($event: Event) {
  const input = $event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
    this.selectedFile = input.files[0];
   }
  }  
  
  resetForm(): void {
    this.bet = {
      name: '',
      stake: 0,
      odds: 0
    };
  } 

  onStakeOrOddsChange(): void {
    this.potentialWin = calculatePotentialWin(this.bet.stake, this.bet.odds);
  }

  async onSubmit()
  {

    if(!this.bet.name || this.bet.stake <= 0 || this.bet.odds <= 1)
      {
        alert('No te olvides de los campos shunsho');
        return;
      }

       if (!this.selectedFile) {
           alert('Selecciona una imagen primero');
           return;
        }
      const base64Image = await this.fileToBase64(this.selectedFile);
      this.bet.image = base64Image;

      this.submitting = true;
      
      this.betService.createBet(this.bet).subscribe({
        next: (createdBet) =>
          {
            this.submitting = false;
            this.resetForm();
            this.betCreated.emit();
             
             this.store.addBet(createdBet);
            alert('Creado suerte! chikitop');

          },
          error : (error) => 
            {
              console.log('error pipipip', error);
              
              this.submitting = false;

              alert('Error al crear la apuesta');
            }
      });

  }


async fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}
 
}
