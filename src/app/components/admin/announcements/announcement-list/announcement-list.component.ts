import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MockDataService } from '../../../../services/mock-data.service';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';


interface Announcement {
  id: string;
  title: string;
  content: string;
  date: Date;
  postedBy: string;
  targetAudience: string;
}

@Component({
  selector: 'app-announcement-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatTableModule,
    MatChipsModule
  ],
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.scss']
})
export class AnnouncementListComponent {
  announcements: Announcement[] = [];
  displayedColumns: string[] = ['title', 'content', 'date', 'target', 'actions'];

  constructor(
    private mockDataService: MockDataService,
    private dialog: MatDialog
  ) {
    this.loadAnnouncements();
  }

  private loadAnnouncements(): void {
    this.announcements = this.mockDataService.getAnnouncements();
  }

  addAnnouncement(): void {
    const dialogRef = this.dialog.open(AnnouncementDialogComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.mockDataService.addAnnouncement(result);
        this.loadAnnouncements();
      }
    });
  }

  viewAnnouncement(announcement: Announcement): void {
    this.dialog.open(AnnouncementDialogComponent, {
      width: '600px',
      data: { announcement, readonly: true }
    });
  }

  deleteAnnouncement(announcement: Announcement): void {
    if (confirm(`Are you sure you want to delete "${announcement.title}"?`)) {
      // Implementation for deletion
      console.log('Delete announcement:', announcement);
    }
  }
}

// Announcement Dialog Component
@Component({
  selector: 'app-announcement-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule
  ],
  template: `
    <div class="announcement-dialog">
      <h2 mat-dialog-title>{{readonly ? 'View Announcement' : data.announcement ? 'Edit Announcement' : 'Add Announcement'}}</h2>
      
      <mat-dialog-content>
        <form [formGroup]="announcementForm" *ngIf="!readonly">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Title</mat-label>
            <input matInput formControlName="title" placeholder="Enter announcement title">
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Content</mat-label>
            <textarea matInput formControlName="content" placeholder="Enter announcement content" rows="6"></textarea>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Target Audience</mat-label>
            <mat-select formControlName="targetAudience">
              <mat-option value="all">All</mat-option>
              <mat-option value="students">Students</mat-option>
              <mat-option value="teachers">Teachers</mat-option>
              <mat-option value="parents">Parents</mat-option>
            </mat-select>
          </mat-form-field>
        </form>

        <div *ngIf="readonly && data.announcement" class="announcement-view">
          <h3>{{data.announcement.title}}</h3>
          <p class="announcement-meta">
            Posted on {{data.announcement.date | date:'medium'}} | 
            Target: {{data.announcement.targetAudience | titlecase}}
          </p>
          <div class="announcement-content">
            {{data.announcement.content}}
          </div>
        </div>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">Cancel</button>
        <button mat-raised-button color="primary" (click)="onSave()" *ngIf="!readonly">
          Save
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .announcement-dialog {
      .full-width {
        width: 100%;
        margin-bottom: 16px;
      }
      
      .announcement-view {
        padding: 16px 0;
        
        h3 {
          margin: 0 0 8px 0;
          color: #333;
        }
        
        .announcement-meta {
          color: #666;
          font-size: 14px;
          margin-bottom: 16px;
        }
        
        .announcement-content {
          line-height: 1.6;
          color: #333;
        }
      }
    }
  `]
})
export class AnnouncementDialogComponent {
  announcementForm: FormGroup;
  readonly = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<YourDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.readonly = data.readonly || false;
    
    this.announcementForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      targetAudience: ['all', Validators.required]
    });

    if (data.announcement && !this.readonly) {
      this.announcementForm.patchValue(data.announcement);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.announcementForm.valid) {
      this.dialogRef.close(this.announcementForm.value);
    }
  }
}