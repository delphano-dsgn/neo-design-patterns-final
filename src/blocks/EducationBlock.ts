import { IBlock } from './IBlock';

export class EducationBlock implements IBlock {
  constructor(private data: any) {}

  public render(): HTMLElement {
    const container = document.createElement('section');
    container.className = 'section';
    
    const title = document.createElement('h2');
    title.textContent = "Освіта (Education)";

    const eduItem = document.createElement('div');
    eduItem.className = 'education-item';
    eduItem.innerHTML = `<strong>${this.data.institution}</strong> — ${this.data.degree} <em>(${this.data.years})</em>`;

    container.appendChild(title);
    container.appendChild(eduItem);
    return container;
  }
}