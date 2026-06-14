import { IBlock } from './IBlock';

export class SummaryBlock implements IBlock {
  constructor(private data: any) {}

  public render(): HTMLElement {
    const container = document.createElement('section');
    container.className = 'section';
    
    const title = document.createElement('h2');
    title.textContent = "Про мене (Summary)";
    
    const p = document.createElement('p');
    p.textContent = this.data.text;

    container.appendChild(title);
    container.appendChild(p);
    return container;
  }
}