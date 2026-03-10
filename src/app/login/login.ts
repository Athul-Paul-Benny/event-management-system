import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

constructor(private router: Router){}

login(email:string, password:string){

const users = JSON.parse(localStorage.getItem("users") || "{}");

if(users[email] && users[email] === password){

localStorage.setItem("userEmail", email);

alert("Login successful");

this.router.navigate(['/events']);

}
else{

alert("Invalid email or password");

}

}

register(email:string, password:string){

let users = JSON.parse(localStorage.getItem("users") || "{}");

if(users[email]){

alert("Account already exists");

return;

}

users[email] = password;

localStorage.setItem("users", JSON.stringify(users));

alert("Account created successfully");

}

}