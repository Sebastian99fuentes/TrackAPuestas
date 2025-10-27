import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-bet-title',
  standalone: true,
  imports: [],
  templateUrl: './bet-title.component.html',
  styleUrl: './bet-title.component.scss'
})
export class BetTitleComponent implements OnInit {
 
  @Input()
  title!: string;

    constructor() {
    
    
  }

  ngOnInit() {
    
  }


  
}
