import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Office } from '../../models/office.model';
import { OfficeService } from '../../services/office-service';
import { ToastService } from '../../services/toast-service';
import { OfficeForm } from '../office-form/office-form';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-office-list',
  standalone: true,
  imports: [RouterLink, OfficeForm],
  templateUrl: './office-list.html',
  styleUrl: './office-list.scss'
})
export class OfficeList implements OnInit {

  private officeService = inject(OfficeService);
  private toast = inject(ToastService);
  protected readonly auth = inject(AuthService);

  offices = signal<Office[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadOffices();
  }

  loadOffices(): void {
    this.officeService.getAllOffices().subscribe({
      next: (data: Office[]) => {
        this.offices.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de récupérer les espaces de coworking.');
        this.loading.set(false);
      }
    });
  }

  deleteOffice(id: string, name: string): void {
    const confirmation = confirm(
      `Voulez-vous vraiment supprimer l'espace "${name}" ? ` +
      `Ses zones et leurs postes seront également supprimés.`
    );

    if (!confirmation) {
      return;
    }

    this.officeService.deleteOffice(id).subscribe({
      next: () => {
        this.toast.success(`Espace "${name}" supprimé.`);
        this.loadOffices();
      },
      error: () => this.toast.error(`Impossible de supprimer l'espace "${name}".`)
    });
  }
}