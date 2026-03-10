import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService } from '../event';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})

export class Dashboard {

  events:any[] = [];

  constructor(private eventService: EventService){
    this.events = this.eventService.getRegisteredEvents();
  }

}