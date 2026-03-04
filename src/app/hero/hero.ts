import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  standalone: true
})
export class Hero implements AfterViewInit {

  private nameText: string = "Je suis Adama SISSOKO";
  private roles: string[] = [
    "Développeur Full Stack",
    " Developpeur Angular",
    " Developpeur Spring Boot ",
    "Developpeur Flutter "
  ];

  private nameIndex = 0;
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;

  ngAfterViewInit(): void {
    this.typeName();
  }

  private typeName() {
    const nameElement = document.getElementById("typing-name");

    if (!nameElement) return;

    if (this.nameIndex < this.nameText.length) {
      nameElement.textContent += this.nameText.charAt(this.nameIndex);
      this.nameIndex++;
      setTimeout(() => this.typeName(), 80);
    } else {
      setTimeout(() => this.typeRole(), 500);
    }
  }

  private typeRole() {
    const roleElement = document.getElementById("typing-role");

    if (!roleElement) return;

    const currentRole = this.roles[this.roleIndex];

    if (!this.isDeleting) {
      roleElement.textContent = currentRole.substring(0, this.charIndex + 1);
      this.charIndex++;

      if (this.charIndex === currentRole.length) {
        this.isDeleting = true;
        setTimeout(() => this.typeRole(), 1000);
        return;
      }

    } else {
      roleElement.textContent = currentRole.substring(0, this.charIndex - 1);
      this.charIndex--;

      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      }
    }

    setTimeout(() => this.typeRole(), this.isDeleting ? 50 : 80);
  }

  downloadCV() {
  const fileUrl = '/Mon CV.pdf';

  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = 'Adama_SISSOKO_CV.pdf';
  link.target = '_blank'; // ouvre aussi dans nouvel onglet
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
}