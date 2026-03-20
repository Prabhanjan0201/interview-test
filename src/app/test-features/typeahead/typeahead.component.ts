import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { UserService } from '../../test-service/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-typeahead',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './typeahead.component.html',
  styleUrl: './typeahead.component.scss'
})
export class TypeaheadComponent implements OnInit {
  constructor(private service: UserService) { }
  text = new FormControl('');
  showdropDown: boolean = false;
  results = []
  ngOnInit(): void {
    this.text.valueChanges.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      switchMap(value => {
        if (!value || value.length < 2) {
          this.results = [];
          return ([])
        }
        return this.service.search(value).pipe(catchError(() => of([])))
      })
    ).subscribe((data: any) => {
      this.results = data;
      this.showdropDown = data.length > 0;
      console.log('results', this.results)
    })
  }

  selectedItem(item: string) {
    this.text.setValue(item);
    this.showdropDown = false;
  }
  closeDropdown() {
    this.showdropDown = false;
  }

}
