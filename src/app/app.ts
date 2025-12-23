import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Favorites } from '@components/favorites/favorites';
import { Toaster } from '@components/toaster/toaster';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Favorites, Toaster],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
