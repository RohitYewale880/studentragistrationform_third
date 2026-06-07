import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'studentragistrationform_third';
  @ViewChild('studentform') studentform! : NgForm

  onSubmit(){
    if(this.studentform.invalid){
      this.studentform.control.markAllAsTouched()
    }else{
      let getconfirm = confirm(`Form is valid save the info...`)
      if(getconfirm){
        this.studentform.reset( )
      }
    }
  }
}
