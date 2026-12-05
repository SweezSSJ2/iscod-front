import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WorkspaceService } from '../../services/workspace-service';
import { ToastService } from '../../services/toast-service';
import { AuthService } from '../../services/auth-service';
import { Workspace, WorkspaceOccupancy } from '../../models/workspace.model';
import { BackButton } from '../back-button/back-button';
import { WorkspaceForm } from '../workspace-form/workspace-form';

@Component({
  selector: 'app-workspace-list',
  standalone: true,
  imports: [RouterLink, BackButton, WorkspaceForm],
  templateUrl: './workspace-list.html',
  styleUrl: './workspace-list.scss'
})
export class WorkspaceList implements OnInit {

  private route = inject(ActivatedRoute);
  private workspaceService = inject(WorkspaceService);
  private toast = inject(ToastService);
  protected readonly auth = inject(AuthService);

  officeId = signal('');
  workspaces = signal<Workspace[]>([]);
  occupancy = signal<ReadonlyMap<string, WorkspaceOccupancy>>(new Map());
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('officeId');

    if (!id) {
      this.errorMessage.set('Identifiant de l’espace introuvable.');
      this.loading.set(false);
      return;
    }

    this.officeId.set(id);
    this.loadWorkspaces();
  }

  loadWorkspaces(): void {
    this.workspaceService.getAllWorkspacesByOffice(this.officeId()).subscribe({
      next: (data) => {
        this.workspaces.set(data);
        this.loading.set(false);
        this.loadOccupancy();
      },
      error: () => {
        this.errorMessage.set('Impossible de récupérer les zones.');
        this.loading.set(false);
      }
    });
  }

  loadOccupancy(): void {
    if (!this.auth.isAdmin()) {
      return;
    }

    this.workspaceService.getOccupancyByOffice(this.officeId()).subscribe({
      next: (data) => this.occupancy.set(new Map(data.map((o) => [o.workspaceId, o]))),
      error: () => this.toast.error('Impossible de récupérer le taux d’occupation des zones.')
    });
  }

  deleteWorkspace(workspace: Workspace): void {
    const confirmation = confirm(
      `Voulez-vous vraiment supprimer la zone "${workspace.name}" ? ` +
      `Tous ses postes seront également supprimés.`
    );

    if (!confirmation) {
      return;
    }

    this.workspaceService.deleteWorkspace(workspace.id).subscribe({
      next: () => {
        this.toast.success(`Zone "${workspace.name}" supprimée.`);
        this.loadWorkspaces();
      },
      error: () => this.toast.error(`Impossible de supprimer la zone "${workspace.name}".`)
    });
  }
}