import { IBlock } from './IBlock';

export class HeaderBlock implements IBlock {
  constructor(private data: any) {}

  public render(): HTMLElement {
    const container = document.createElement('header');
    
    const nameNode = document.createElement('h1');
    nameNode.textContent = this.data.name;
    
    const titleNode = document.createElement('div');
    titleNode.style.fontWeight = 'bold';
    titleNode.textContent = this.data.title;

    const contactsUl = document.createElement('ul');
    contactsUl.style.padding = '0';
    contactsUl.style.listStyle = 'none';
    
    this.data.contacts.forEach((contact: string) => {
      const li = document.createElement('li');
      li.textContent = contact;
      contactsUl.appendChild(li);
    });

    container.appendChild(nameNode);
    container.appendChild(titleNode);
    container.appendChild(contactsUl);
    return container;
  }
}