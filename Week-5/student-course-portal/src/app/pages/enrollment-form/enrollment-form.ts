import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.css'
})
export class EnrollmentForm {
  @ViewChild('enrollForm') enrollForm?: NgForm;

  studentName = '';
  studentEmail = '';
  courseId: number | null = null;
  preferredSemester = '';
  agreeToTerms = false;

  submitted = false;

  onSubmit(form: NgForm): void {

    console.log(form.value);

    console.log(form.valid);

    this.submitted = true;

  }

  hasUnsavedChanges(): boolean {
    return this.enrollForm?.dirty === true && !this.submitted;
  }

}
