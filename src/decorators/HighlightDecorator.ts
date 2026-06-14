export class HighlightDecorator {
  public static decorate(elements: NodeListOf<HTMLElement> | HTMLElement[]): void {
    elements.forEach(element => {
      // Перевіряємо прапорець, який ми дбайливо залишили у датасеті вузла Leaf
      if (element.dataset.isRecent === 'true') {
        element.classList.add('highlight');
      }
    });
  }
}