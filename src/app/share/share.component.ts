import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { appConfig } from '../app.config';
import { LinkService } from '../link-service.service';
import { HttpBackend, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interface representing a resource submission from the form.
 */
interface ResourceSubmission {
  type: string;
  content: string;
}

@Component({
  selector: 'app-share',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './share.component.html',
  styleUrl: './share.component.css',
})
export class ShareComponent implements OnInit {
  shareForm!: FormGroup;

  submittedValues: WritableSignal<ResourceSubmission | null> = signal(null);
  isSubmitted: WritableSignal<boolean> = signal(false);
  output: WritableSignal<string | null> = signal(null);
  isError: WritableSignal<boolean> = signal(false);

  constructor(
    private formBuilder: FormBuilder,
    private linkservice: LinkService
  ) {}

  ngOnInit() {
    this.shareForm = this.formBuilder.group({
      type: ['text', [Validators.required]],
      content: ['', [Validators.required, Validators.minLength(3)]],

      vanity: [''],
      expires: ['', [Validators.pattern('[0-9]*[.]?[0-9]+')]],

    });
  }

  onSubmit() {
    if (this.shareForm.valid) {
      const resourceType: string = this.shareForm.get('type')?.value;
      const resourceContent: string = this.shareForm.get('content')?.value;


      const expiration = this.shareForm.get('expires')?.value;

      let vanityurl: string = '';
      vanityurl = this.shareForm.get('vanity')?.value;

      // TODO: Replace this with actual submission logic!
      const myobserver = {
        next: (shorturl: string) => {
          this.output.set(shorturl);
          this.isError.set(false);
        },
        error: (err: any) => this.isError.set(true),
      };
      this.linkservice.createLink(resourceType, resourceContent, vanityurl, expiration).subscribe(myobserver);


      // Store the values for display in the submittedValues Signal
      this.submittedValues.set({
        type: resourceType,
        content: resourceContent,
      });
      this.isSubmitted.set(true);
    } else {
      // Mark all fields as touched to trigger validation visuals
      this.shareForm.markAllAsTouched();
    }
  }
}
