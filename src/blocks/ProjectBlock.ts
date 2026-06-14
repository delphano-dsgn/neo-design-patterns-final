import { IBlock } from './IBlock';

export class ProjectBlock implements IBlock {
  constructor(private project: any) {}

  public render(): HTMLElement {
    const card = document.createElement('div');
    card.className = 'project-item';
    
    // Передаємо прапорець у dataset для декоратора
    card.dataset.isRecent = String(this.project.isRecent);

    const projectTitle = document.createElement('h3');
    projectTitle.style.margin = '5px 0 2px 0';
    projectTitle.textContent = this.project.title;

    const desc = document.createElement('p');
    desc.style.margin = '0';
    desc.textContent = this.project.description;

    card.appendChild(projectTitle);
    card.appendChild(desc);
    return card;
  }
}