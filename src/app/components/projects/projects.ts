import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [NgFor],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  standalone: true
})
export class Projects {
projects = [
    {
      title: 'E-Commerce Website',
      description: 'Modern online store with product filtering, cart, and payment system.',
      image: 'assets/project1.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio to showcase my design and coding projects.',
      image: 'assets/project2.png',
      tech: ['HTML', 'CSS', 'Bootstrap'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Weather App',
      description: 'Responsive app showing real-time weather data using API integration.',
      image: 'assets/project3.png',
      tech: ['HTML', 'CSS', 'API'],
      github: '#',
      demo: '#'
    }
  ];
}

