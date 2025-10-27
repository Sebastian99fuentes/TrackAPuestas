import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BetCreate, BetResponse, BetResult, BetUpdate } from '../../Models/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BetServiceService {

  private  apiUrl = 'http://localhost:5087/api';


  constructor(private http: HttpClient) { }


    // Obtener todas las apuestas
  getAllBets(): Observable<BetResponse[]> {
    return this.http.get<BetResponse[]>(`${this.apiUrl}/bet`);
  }

    // Crear nueva apuesta
  createBet(bet: BetCreate): Observable<BetResponse> {
    return this.http.post<BetResponse>(`${this.apiUrl}/bet`, bet);
  }

    // Actualizar apuesta CON soporte para imágenes
  updateBet(bet: BetUpdate): Observable<BetResponse> {
    return this.http.put<BetResponse>(`${this.apiUrl}/bet`, bet);
  }





  
    // Método específico para actualizar con archivo de imagen
  updateBetWithImage(
    betId: string, 
    actualWin: number | null, 
    result: BetResult, 
    imageFile?: File
  ): Observable<BetResponse> {
    
    const formData = new FormData();
    formData.append('Id', betId);
    formData.append('ActualWin', actualWin?.toString() || '');
    formData.append('Result', result.toString());

    if (imageFile) {
      formData.append('TicketImage', imageFile, imageFile.name);
    }

    return this.http.put<BetResponse>(`${this.apiUrl}/bet`, formData);
  }

  // Convertir archivo a Uint8Array (para enviar como byte[])
  async fileToUint8Array(file: File): Promise<{ data: Uint8Array, contentType: string }> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          const uint8Array = new Uint8Array(arrayBuffer);
          resolve({
            data: uint8Array,
            contentType: file.type
          });
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = (error) => reject(error);
      reader.readAsArrayBuffer(file);
    });
  }

  // Convertir byte[] a URL base64 (para mostrar imágenes)
  convertToImageUrl(ticketImage: Uint8Array | null, contentType: string | null): string | null {
    if (!ticketImage || !contentType) return null;
    
    const base64 = btoa(
      new Uint8Array(ticketImage).reduce(
        (data, byte) => data + String.fromCharCode(byte), ''
      )
    );
    return `data:${contentType};base64,${base64}`;
  }

  
}
