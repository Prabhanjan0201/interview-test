import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class UserService{

    msgTransfer = new BehaviorSubject<string>('');
    changedMsg$ = this.msgTransfer.asObservable();

    sendBehaviourMsg(msg:string){
        this.msgTransfer.next(msg);
    }
}