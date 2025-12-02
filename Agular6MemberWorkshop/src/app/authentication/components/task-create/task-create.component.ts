import { Component, OnInit } from '@angular/core';
import { ITaskCreateComponent } from './task-create.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AppURL } from 'src/app/app.url';
import { AuthURL } from '../../authentication.url';

@Component({
  selector: 'app-task-create',
  templateUrl: './task-create.component.html',
  styleUrls: ['./task-create.component.css']
})
export class TaskCreateComponent implements ITaskCreateComponent {

  constructor(
    private builder: FormBuilder,
    private router: Router
  ) {
    this.initialLoadFormData();
   }

  form: FormGroup;
  onSubmit(): void {
    console.log(this.form.value);
  }

  onAssign(): void {
    this.router.navigate(['', AppURL.Authen, 
                                AuthURL.Members, 
                                 'onAssign'
                              ]);
  }

  private initialLoadFormData() {
    this.form = this.builder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      assign_to_id: ['', Validators.required],
      priority: ['', Validators.required],
      start_date: ['', Validators.required],
      due_date: ['', Validators.required]
    })
  }

}
