import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../model/students';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
 @Input() getStdInfo! : Array<Istd>
 @Output() emitEditStd : EventEmitter<Istd> = new EventEmitter<Istd>()
 @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()

 constructor(
    private matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackByFun(index : number, student : Istd){
       return student.stdId
  }

  onEditStd(editStd:Istd){
    this.emitEditStd.emit(editStd)
  }

  onRemoveStd(removeId:string){
    let config = new MatDialogConfig()
    config.width = '400px',
    config.disableClose = true,
    config.data = `Are you sure, you want to remove student information which id "${removeId}"`
     let matDialogRef = this.matDialog.open(GetConfirmComponent, config)
      matDialogRef.afterClosed()
      .subscribe(GetConfirmComponent =>{
        if(GetConfirmComponent === true){
          this.emitRemoveId.emit(removeId) 
        }
      })
  }

}
