import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Master {
  onlogin: Subject<boolean> = new Subject<boolean>();

  constructor() { }
}
