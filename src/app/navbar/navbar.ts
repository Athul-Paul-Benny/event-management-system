import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})

export class Navbar {

  constructor(private router: Router){}

  isLoggedIn(){

    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem("userEmail") !== null;
    }

    return false;

  }

  logout(){

    if (typeof window !== 'undefined') {
      localStorage.removeItem("userEmail");
    }

    alert("Logged out successfully");

    this.router.navigate(['/']);

  }

}