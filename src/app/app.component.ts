import { Component  } from '@angular/core';
import { BetCreateComponent } from "./bet-create/bet-create.component";
import { BetCardComponent } from "./bet-card/bet-card.component";
import { BetCardUpdateComponent } from "./bet-card-update/bet-card-update.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BetCreateComponent, BetCardComponent, BetCardUpdateComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  
  
}
