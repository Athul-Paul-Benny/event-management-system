import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService } from '../event';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.css']
})

export class EventList {

  constructor(private eventService: EventService){}

  events = [

    { name:'Tech Conference', date:'10 April', location:'Bangalore', price:500 },

    { name:'Music Festival', date:'15 May', location:'Mumbai', price:800 },

    { name:'Startup Meetup', date:'20 June', location:'Delhi', price:300 }

  ];

  register(event:any){

    const result = this.eventService.registerEvent(event);

    if(result === "already"){
      alert("You already registered for this event");
    }
    else{
      alert("Registration successful");
    }

  }

}