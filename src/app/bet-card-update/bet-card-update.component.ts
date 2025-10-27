import { Component, inject, signal } from '@angular/core';
import { BetServiceService } from '../services/bet-service.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BetResponse, BetResult, BetResultLabel } from '../../Models/models';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-bet-card-update',
  standalone: true,
  imports: [ReactiveFormsModule,],
  templateUrl: './bet-card-update.component.html',
  styleUrl: './bet-card-update.component.scss'
})
export class BetCardUpdateComponent {
  private betService = inject(BetServiceService);
  private fb = inject(FormBuilder);
  private sanitizer = inject(DomSanitizer); // ← Agregar DomSanitizer

  updateForm: FormGroup;
  selectedFile = signal<File | null>(null);
  imagePreview = signal<SafeUrl | null>(null); // ← Cambiar a SafeUrl
  isUpdating = signal(false);
  bets = signal<BetResponse[]>([]);

  betResults = Object.keys(BetResult)
    .filter(key => isNaN(Number(key)))
    .map(key => ({
      value: BetResult[key as keyof typeof BetResult],
      label: BetResultLabel[BetResult[key as keyof typeof BetResult]]
    }));

  constructor() {
    this.updateForm = this.fb.group({
      betId: ['', Validators.required],
      actualWin: [null],
      result: [BetResult.Pending, Validators.required]
    });

    this.loadBets();
  }

  // Cargar apuestas existentes
  async loadBets(): Promise<void> {
    try {
      const betsData = await this.betService.getAllBets().toPromise() || [];
      this.bets.set(betsData);
    } catch (error) {
      console.error('Error loading bets:', error);
    }
  }

  // Cuando se selecciona un archivo - CORREGIDO
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona solo archivos de imagen');
        return;
      }

      // Validar tamaño (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen no debe superar los 5MB');
        return;
      }

      this.selectedFile.set(file);

      // Crear preview usando DomSanitizer
      const reader = new FileReader();
      reader.onload = (e) => {
        const unsafeUrl = e.target?.result as string;
        // Usar bypassSecurityTrustUrl para permitir data URLs
        const safeUrl = this.sanitizer.bypassSecurityTrustUrl(unsafeUrl);
        this.imagePreview.set(safeUrl);
      };
      reader.readAsDataURL(file);
    }
  }

async updateBet(): Promise<void> {
  if (this.updateForm.invalid) {
    this.markFormGroupTouched();
    return;
  }

  this.isUpdating.set(true);

  try {
    const formData = this.updateForm.value;
    const currentFile = this.selectedFile();

    let result;

    if (currentFile) {
      //  Llamas al método que ya envía con FormData
      result = await this.betService
        .updateBetWithImage(formData.betId, formData.actualWin, Number(formData.result), currentFile)
        .toPromise();
    } else {
      // Si no hay imagen, usa el otro método que ya tienes
      const updateData = {
        id: formData.betId,
        actualWin: formData.actualWin,
        result: Number(formData.result),
        ticketImage: null,
        imageContentType: null
      };
      result = await this.betService.updateBet(updateData).toPromise();
    }

    console.log('Bet updated successfully:', result);
    alert('Apuesta actualizada exitosamente!');
    this.resetForm();
    this.loadBets();

  } catch (error) {
    console.error('Error updating bet:', error);
    alert('Error al actualizar la apuesta.');
  } finally {
    this.isUpdating.set(false);
  }
}



  // Eliminar imagen seleccionada
  removeImage(): void {
    this.selectedFile.set(null);
    this.imagePreview.set(null);
    // Limpiar el input file
    const fileInput = document.getElementById('ticketImage') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  // Seleccionar apuesta existente
  // onBetSelect(betId: string): void {
  //   const selectedBet = this.bets().find(bet => bet.Id === betId);
  //   if (selectedBet) {
  //     this.updateForm.patchValue({
  //       betId: selectedBet.Id,
  //       actualWin: selectedBet.actualWin,
  //       result: selectedBet.result
  //     });

  //     // Si la apuesta ya tiene imagen, mostrar preview usando DomSanitizer
  //     if (selectedBet.image) {
  //       const safeUrl = this.sanitizer.bypassSecurityTrustUrl(selectedBet.image);
  //       this.imagePreview.set(safeUrl);
  //     }
  //   }
  // }

  // Resetear formulario
  resetForm(): void {
    this.updateForm.reset({
      result: BetResult.Pending
    });
    this.selectedFile.set(null);
    this.imagePreview.set(null);
  }

  // Marcar todos los campos como touched para mostrar errores
  private markFormGroupTouched(): void {
    Object.keys(this.updateForm.controls).forEach(key => {
      const control = this.updateForm.get(key);
      control?.markAsTouched();
    });
  }

  // Helper para mostrar errores
  getFieldError(fieldName: string): string {
    const control = this.updateForm.get(fieldName);
    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        return 'Este campo es requerido';
      }
    }
    return '';
  }

  // Método para obtener la apuesta seleccionada
  getSelectedBet(): BetResponse | null {
    const betId = this.updateForm.get('Id')?.value;
    if (!betId) return null;
    
    return this.bets().find(bet => bet.id === betId) || null;
  }
}
