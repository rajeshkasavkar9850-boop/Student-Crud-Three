import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatDialogModule } from "@angular/material/dialog";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatCardModule } from "@angular/material/card";


let matArr = [
    MatButtonModule,
    FormsModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatCardModule
]

@NgModule({
   imports : [...matArr],
   exports : [...matArr]
})

export class MaterialModule{

}