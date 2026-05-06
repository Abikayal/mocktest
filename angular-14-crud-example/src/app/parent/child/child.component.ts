import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html'
})
export class ChildComponent {

  @Input() message: string = "";

  @Output() senddata = new EventEmitter<string>(); // ✅ exact name

  sendData() {
    this.senddata.emit("Hello, I am from child");
  }
}