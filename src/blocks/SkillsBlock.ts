import { IBlock } from './IBlock';

export class SkillsBlock implements IBlock {
  constructor(private data: any) {}

  public render(): HTMLElement {
    const container = document.createElement('section');
    container.className = 'section';
    
    const title = document.createElement('h2');
    title.textContent = "Навички (Skills)";

    const ul = document.createElement('ul');
    ul.className = 'skills-list';
    
    this.data.categories.forEach((skill: string) => {
      const li = document.createElement('li');
      li.textContent = skill;
      ul.appendChild(li);
    });

    container.appendChild(title);
    container.appendChild(ul);
    return container;
  }
}