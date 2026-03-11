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
  message$!:Observable<string>
  constructor(private service : UserService,private router: Router){}
  
  ngOnInit(): void {
    this.message$ = this.service.changedMsg$;
    const obs = new Observable(observer => {
      observer.next(1);
      observer.next(2);

      observer.complete();
    });
    obs.subscribe(val => console.log('val',val))
  }

  sendBehaviourMsg(){
    this.service.sendBehaviourMsg('Hi from BehaviourMsg');
    this.router.navigate(['/use']);
  }
}
