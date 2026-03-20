import { Component, OnInit } from '@angular/core';
import { UserService } from '../../test-service/user.service';
import { CommonModule } from '@angular/common';
import { filter, Observable, Subscription } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-use-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './use-component.component.html',
  styleUrl: './use-component.component.scss'
})
export class UseComponentComponent  implements OnInit{
  
  message:string | null = '';
  form!: FormGroup;
  sub!:Subscription;

  constructor(private service : UserService, private fb:FormBuilder){}

  ngOnInit(): void {
    this.service.changedMsg$
    .pipe(filter(msg => msg !== null))
    .subscribe(msg =>{
      console.log(msg);
      this.message = msg;
    });

    this.sub = this.service.neMsg$.subscribe(()=>{
      this.loadRef();
    })

    this.form = this.fb.group({
      name: [''],
      contactmethod: ['email'],
      phone: ['']
    });

    this.service.replayMsg$.subscribe(user =>{
      console.log("User",user)
    })
  }

  loadRef(){
    console.log('...component2')
  }


}
