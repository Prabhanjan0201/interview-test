import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-common-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './common-form.component.html',
  styleUrl: './common-form.component.scss'
})
export class CommonFormComponent implements OnInit{

  form!: FormGroup;

  formConfig: any = [
    { type: 'text', name: 'firstName', label: 'First Name' ,validators: [Validators.required]},

    { type: 'email', name: 'email', label: 'Email',validators: [Validators.required, Validators.email] },

    { type: 'password', name: 'password', label: 'Password',validators: [Validators.required, Validators.minLength(6)] }
  ];

  constructor(private fb:FormBuilder){}

  ngOnInit(): void {
    this.form  = this.fb.group({});
    this.formConfig.forEach((field:any)=>{
      this.form.addControl(
        field.name,
        this.fb.control('',field.validators || [])
      )
    })
  }

  OnSubmit(){
    console.log(this.form.value);
    setTimeout(()=>{
      this.form.reset();
    },5000)
  }

}
