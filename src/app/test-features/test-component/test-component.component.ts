import { Component, OnInit } from '@angular/core';
import { UserService } from '../../test-service/user.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-test-component',
  standalone: true,
  imports: [],
  templateUrl: './test-component.component.html',
  styleUrl: './test-component.component.scss'
})
export class TestComponentComponent  implements OnInit{
  message$!:Observable<string | null>
  users$!:Observable<any>
  constructor(private service : UserService,private router: Router){}
  
  ngOnInit(): void {
    console.log('Component1 loaded');
    this.message$ = this.service.changedMsg$;
    this.service.sendSubjectMsg();
  }

  sendBehaviourMsg(){
    this.service.sendBehaviourMsg('Hi from BehaviourMsg');
    this.router.navigate(['/use']);
  }

  onRefreshClick() {
    this.service.sendSubjectMsg();
    this.router.navigate(['/use']);
  }
}
