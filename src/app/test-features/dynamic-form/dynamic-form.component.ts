import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { MaskCardPipe } from '../../pipes/mask-card.pipe';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  providers: [MaskCardPipe],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss'
})
export class DynamicFormComponent implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder,private mask:MaskCardPipe) {}

    ngOnInit(): void {

    this.form = this.fb.group({
      name: [''],
      contactMethod: ['email'],
      email:[''],
      phone: ['']
    });

    this.form.get('contactMethod')?.valueChanges.subscribe(method=>{
      const phone = this.form.get('phone');
      // this.myForm.get('amount')?.patchValue(formattedValue, { emitEvent: false });
      if(method === 'phone'){
        phone?.setValidators([Validators.required,Validators.pattern('^[0-9]{10}$')]);
      }else{
        phone?.clearValidators;
      }
      phone?.updateValueAndValidity();
    });

    // this.form.get('phone')?.valueChanges.subscribe(value =>{
    //   if(value){
    //   const formatted = this.mask.transform(value);
    //   this.form.get('phone')?.patchValue(formatted,{emitEvent:false});
    //   }
    // })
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
