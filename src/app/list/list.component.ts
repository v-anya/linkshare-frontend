import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { LinkService } from '../link-service.service';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Resource } from './Resource';

@Component({
  selector: 'app-list',
  imports: [ReactiveFormsModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent implements OnInit {
  listForm!: FormGroup;
  isSubmitted: WritableSignal<boolean> = signal(false);
  tabledata: WritableSignal<Resource[] | null> = signal(null);
  views: WritableSignal<number> = signal(0);
  typefilter: WritableSignal<string> = signal('all');
  constructor(
    private linkservice: LinkService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit() {
    //subcribe to service get method
    this.listForm = this.formBuilder.group({
      type: ['All'],
      minimum_views: ['', [Validators.min(0), Validators.pattern('[0-9]*')]],
    });

    const myobserver = {
      next: (JSONdata: any) =>
        this.tabledata.set(Object.values(JSONdata as Object)),

      error: (err: any) => console.error('Error:', err),
    };
    this.linkservice.getResources().subscribe(myobserver);
  }

  onSubmit() {
    if (this.listForm.valid) {
      this.views.set(this.listForm.get('minimum_views')?.value);
      this.typefilter.set(this.listForm.get('type')?.value);
    } else {
      // Mark all fields as touched to trigger validation visuals
      this.listForm.markAllAsTouched();
    }
  }
}
