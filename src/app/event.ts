import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class EventService {

  registerEvent(event:any){

    const email = localStorage.getItem("userEmail");

    let events = JSON.parse(localStorage.getItem(email!) || "[]");

    const alreadyRegistered = events.find((e:any) => e.name === event.name);

    if(alreadyRegistered){
      return "already";
    }

    events.push(event);

    localStorage.setItem(email!, JSON.stringify(events));

    return "success";
  }

  getRegisteredEvents(){

    const email = localStorage.getItem("userEmail");

    return JSON.parse(localStorage.getItem(email!) || "[]");

  }

}