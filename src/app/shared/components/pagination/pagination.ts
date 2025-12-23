import { Component, effect, input, output, signal } from '@angular/core';
import { Button } from '@components/button/button';
import { Pagination as IPagination } from "@core/models/pagination.model";

@Component({
  selector: 'app-pagination',
  imports: [Button],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  total = input(0, {
    transform: (value: number) => 
      value > 500 ? 500 : value
  });
  pageSize = input(10);
  currentPage = input(1);
  pages = signal<number[]>([])
  
  firstPage = 1;
  range = 2;

  pageChanged = output<IPagination>();

  constructor() {
    effect(() => this.calculatePages())
  }

  goTo(page: number) {
    if (page < this.firstPage 
      && page > this.total()) {
      return;
    }

    this.emitPage(page)
  }

  private calculatePages() {
    if (this.currentPage() < this.range) {
      this.pages.set([1, 2, 3])
    }

    if (this.currentPage() > this.firstPage && this.currentPage() < this.total()) {
      this.pages.set([
        this.currentPage() - 1, 
        this.currentPage(), 
        this.currentPage() + 1
      ])
    }
    
    if (this.currentPage() === this.total()) {
      this.pages.set([
        this.currentPage() - 2, 
        this.currentPage() - 1, 
        this.currentPage()
      ])
    }
  }

  private emitPage(page: number, pageSize = this.pageSize()) {
    this.pageChanged.emit({ page, pageSize });
  }
}
