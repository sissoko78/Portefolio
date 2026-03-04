import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [NgFor],
  templateUrl: './services.html',
  styleUrl: './services.css',
  standalone: true
})
export class Services {

   services = [
    {
      title: 'Web Development',
      description: 'I create responsive, modern websites using the latest technologies and best practices.',
      icon: 'fas fa-code',
      tags: ['Responsive Design', 'Performance Optimized', 'SEO Friendly']
    },
    {
      title: 'Mobile Development',
      description: 'Building cross-platform mobile applications that work seamlessly on iOS and Android.',
      icon: 'fas fa-mobile-alt',
      tags: ['Cross Platform', 'Native Performance', 'User Friendly']
    },
    {
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful interfaces focused on usability and accessibility.',
      icon: 'fas fa-palette',
      tags: ['User Centered', 'Modern Design', 'Accessibility']
    }
  ];
}
