import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss'
})
export class DynamicFormComponent implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

    ngOnInit(): void {

    this.form = this.fb.group({
      name: [''],
      contactMethod: ['email'],
      email:[''],
      phone: ['']
    });

    this.form.get('contactMethod')?.valueChanges.subscribe(method=>{
      const phone = this.form.get('phone');

      if(method === 'phone'){
        phone?.setValidators([Validators.required,Validators.pattern('[0-9]{10}')])
      }else{
        phone?.clearValidators;
      }
      phone?.updateValueAndValidity();
    })
  }

  submitForm() {
    console.log(this.form.value);

    if (this.form.valid) {
      console.log("Form Submitted", this.form.value);
    } else {
      console.log("Form Invalid");
      this.form.markAllAsTouched();
    }
  }
}
