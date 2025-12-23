import { Component, input, model, OnDestroy, output } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, takeWhile } from 'rxjs';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnDestroy {
  debounce = input(300);
  searchChange = output<string>();

  search$ = model<string>('');
  private listening = true;
  
  constructor() {
    toObservable(this.search$)
      .pipe(
        debounceTime(this.debounce()),
        distinctUntilChanged(),
        takeWhile(() => this.listening),
      )
      .subscribe(value => this.searchChange.emit(value));
  }
  
  clear() {
    this.search$.set('');
  }

  ngOnDestroy() {
    this.listening = false;
  }
}