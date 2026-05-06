import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  parentmessage:string="hello! i am from parent"

  childmsg:string=""
  getmessage(msg:string){
    this.childmsg=msg;

  }
}
