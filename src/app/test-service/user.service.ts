import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, map, Observable, ReplaySubject, Subject } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class UserService{

    private API_URL = 'https://jsonplaceholder.typicode.com/comments';

    constructor(private http:HttpClient){}

    msgTransfer = new BehaviorSubject<string | null>(null);
    changedMsg$ = this.msgTransfer.asObservable();

    refreshSubject = new Subject<void>();
    neMsg$ =  this.refreshSubject.asObservable();

    private replaySub = new ReplaySubject(1);
    replayMsg$ = this.replaySub.asObservable();

    sendBehaviourMsg(msg:string){
        this.msgTransfer.next(msg);
    }

    sendSubjectMsg(){
        this.refreshSubject.next();
    }

    search(text: string): Observable<string[]> {
        return this.http.get(this.API_URL).pipe(
            map((val: any) =>
                val
                    .map((user: any) => user.name)
                    .filter((name: any) => name.toLowerCase().includes(text.toLowerCase())))
        )
    }

    getAllUsers():Observable<any>{
        return this.http.get(this.API_URL)
    }

}