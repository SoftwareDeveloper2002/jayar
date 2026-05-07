// navbar.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  dropdownOpen = false;

  currentDate = '';
  currentTime = '';

  ngOnInit(): void {
    this.updateDateTime();

    setInterval(() => {
      this.updateDateTime();
    }, 1000);
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  updateDateTime() {
    const now = new Date();

    this.currentDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    this.currentTime = now.toLocaleTimeString('en-US');
  }
}
