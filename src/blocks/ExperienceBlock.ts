import { IBlock } from './IBlock';
import { ProjectBlock } from './ProjectBlock';

export class ExperienceBlock implements IBlock {
  private childProjects: ProjectBlock[] = [];

  constructor(private data: any) {
    if (this.data.projects && Array.isArray(this.data.projects)) {
      this.data.projects.forEach((proj: any) => {
        this.childProjects.push(new ProjectBlock(proj));
      });
    }
  }

  public render(): HTMLElement {
    const container = document.createElement('section');
    container.className = 'section';
    
    const title = document.createElement('h2');
    title.textContent = "Досвід роботи (Experience)";
    container.appendChild(title);

    const expItem = document.createElement('div');
    expItem.className = 'experience-item';
    expItem.innerHTML = `<strong>${this.data.company}</strong> <em>(${this.data.period})</em>`;
    container.appendChild(expItem);

    // Рекурсивно додаємо дочірні проекти Компонувальника
    this.childProjects.forEach(projectBlock => {
      container.appendChild(projectBlock.render());
    });

    return container;
  }
}