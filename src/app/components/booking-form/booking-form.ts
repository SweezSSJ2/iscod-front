import { Component, OnInit, inject, signal, viewChild } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { MatCalendar, MatCalendarCellClassFunction } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { BookingService } from '../../services/booking-service';
import { startOfToday, toIsoDate } from '../../utils/date.util';
import { BackButton } from '../back-button/back-button';

@Component({
  selector: 'app-booking-form',
  imports: [MatCalendar, DatePipe, BackButton],
  providers: [provideNativeDateAdapter()],
  templateUrl: './booking-form.html',
  styleUrl: './booking-form.scss',
})
export class BookingForm implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly bookingService = inject(BookingService);

  private readonly calendar = viewChild.required(MatCalendar);
  private readonly computerId = this.route.snapshot.paramMap.get('computerId') ?? '';

  protected readonly minDate = startOfToday();

  private readonly bookedDates = signal<ReadonlySet<string>>(new Set());
  protected readonly selectedDates = signal<readonly string[]>([]);
  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly dateFilter = (date: Date | null): boolean =>
    !!date && !this.bookedDates().has(toIsoDate(date));

  protected readonly dateClass: MatCalendarCellClassFunction<Date> = (date) => {
    const iso = toIsoDate(date);
    if (this.selectedDates().includes(iso)) return 'selected-day';
    if (this.bookedDates().has(iso)) return 'booked-day';
    return '';
  };

  ngOnInit(): void {
    this.loadBookedDates();
  }

  protected toggleDate(date: Date | null): void {
    if (!date) return;
    const iso = toIsoDate(date);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    this.selectedDates.update((dates) =>
      dates.includes(iso) ? dates.filter((d) => d !== iso) : [...dates, iso].sort(),
    );
    this.refreshCalendar();
  }

  protected removeDate(iso: string): void {
    this.selectedDates.update((dates) => dates.filter((d) => d !== iso));
    this.refreshCalendar();
  }

  protected submit(): void {
    if (this.selectedDates().length === 0) return;

    this.submitting.set(true);
    this.errorMessage.set(null);

    this.bookingService
      .book({ computerId: this.computerId, dates: [...this.selectedDates()] })
      .subscribe({
        next: (bookings) => {
          this.successMessage.set(`${bookings.length} jour(s) réservé(s).`);
          this.afterSubmit();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage.set(this.toMessage(error));
          this.afterSubmit();
        },
      });
  }

  private afterSubmit(): void {
    this.selectedDates.set([]);
    this.submitting.set(false);
    this.loadBookedDates();
  }

  private loadBookedDates(): void {
    this.bookingService
      .getBookedDates(this.computerId, toIsoDate(this.minDate))
      .subscribe((dates) => {
        this.bookedDates.set(new Set(dates));
        this.refreshCalendar();
      });
  }

  private refreshCalendar(): void {
    this.calendar().updateTodaysDate();
  }

  private toMessage(error: HttpErrorResponse): string {
    if (error.status === 409) return 'Un ou plusieurs jours viennent d’être réservés par quelqu’un d’autre.';
    return error.error?.detail ?? 'Impossible de réserver pour le moment.';
  }
}