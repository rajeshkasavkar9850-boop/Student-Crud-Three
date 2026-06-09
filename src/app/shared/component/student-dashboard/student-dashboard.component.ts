import { Component, OnInit } from '@angular/core';
import { Istd } from '../../model/students';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
   stdsArr:Array<Istd> = [
    {
    fname : 'Raju',
    lname : 'Kumar',
    email : 'rajesh@gmail.com',
    contact : 9876543210,
    stdId : '101',
    isActive : false
  },

  {
    fname : 'Sagar',
    lname : 'Sharma',
    email : 'Sagar@gmail.com',
    contact : 9876543211,
    stdId : '102',
    isActive : true
  },

  {
    fname : 'Asha',
    lname : 'Patil',
    email : 'asha@gmail.com',
    contact : 9876543212,
    stdId : '103',
    isActive : false
  },
  {
    fname : 'karan',
    lname : 'Dondge',
    email : 'karan@gmail.com',
    contact : 9876543212,
    stdId : '104',
    isActive : true
  }
  ];

  editStdObj! : Istd
  constructor(
    private snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  }

  getNewStd(std : Istd){
     this.stdsArr = [...this.stdsArr, std]
     this.snackBar.openSnackBar(`The student "${std.fname}" is infortion add successfully`)
  }

  getEditStd(editStd:Istd){
  console.log(editStd)
  this.editStdObj = editStd
  }

  getUpdatedStd(updateStd:Istd){
  let GET_INDEX = this.stdsArr.findIndex(s => s.stdId === updateStd.stdId)
   this.stdsArr[GET_INDEX] = updateStd
   this.snackBar.openSnackBar(`The student "${updateStd.fname}" is information updated successfully!!`)
  }

  getRemovedId(removeId:string){
     let GET_INDEX = this.stdsArr.findIndex(s => s.stdId === removeId)
     let removesStd = this.stdsArr.splice(GET_INDEX,1)
     this.snackBar.openSnackBar(`The student "${removesStd[0].lname}" is information removed successfully!!!`)
  }

}
