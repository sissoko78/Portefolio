import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Hero } from "./hero/hero";
import { Projects } from "./components/projects/projects";
import { Services } from "./components/services/services";
import { About } from "./about/about";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Projects, Services, About],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {
  protected readonly title = signal('portefolio');
}
