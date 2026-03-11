import { Component, OnInit } from '@angular/core';
import { UserService } from '../../test-service/user.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-use-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './use-component.component.html',
  styleUrl: './use-component.component.scss'
})
export class UseComponentComponent  implements OnInit{
  
  message = '';
  form!: FormGroup;

  constructor(private service : UserService, private fb:FormBuilder){}
  
  ngOnInit(): void {
    this.service.changedMsg$.subscribe((msg:string)=>{
      this.message = msg;
      console.log('msg',msg);
    });

    this.form = this.fb.group({
      name:[''],
      contactmethod:['email'],
      phone:['']
    });

    this.form
  }


}
