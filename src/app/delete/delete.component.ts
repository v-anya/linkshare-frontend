import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { LinkService } from '../link-service.service';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { setThrowInvalidWriteToSignalError } from '@angular/core/primitives/signals';
@Component({
  selector: 'app-delete',
  imports: [ReactiveFormsModule],
  templateUrl: './delete.component.html',
  styleUrl: './delete.component.css',
})
export class DeleteComponent {
  deleteForm!: FormGroup;
  isSubmitted: WritableSignal<boolean> = signal(false);
  isError: WritableSignal<boolean> = signal(false);

  constructor(
    private linkservice: LinkService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit() {
    this.deleteForm = this.formBuilder.group({
      id: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.deleteForm.valid) {
      const myobserver = {
        next: () => this.isError.set(false),
        complete: () => {
          this.isError.set(false);
          this.isSubmitted.set(true);
        },
        error: (err: any) => {
          this.isError.set(true);
          this.isSubmitted.set(false);
        },
      };
      this.linkservice
        .deleteResource(this.deleteForm.get('id')!.value)
        .subscribe(myobserver);
    } else {
      // Mark all fields as touched to trigger validation visuals
      this.deleteForm.markAllAsTouched();
    }
  }
}
