import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Computer } from '../../models/computer.model';
import { Workspace } from '../../models/workspace.model';
import { ComputerService } from '../../services/computer-service';
import { WorkspaceService } from '../../services/workspace-service';
import { ToastService } from '../../services/toast-service';
import { AuthService } from '../../services/auth-service';
import { BackButton } from '../back-button/back-button';
import { ComputerForm } from '../computer-form/computer-form';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-computer-list',
  standalone: true,
  imports: [BackButton, ComputerForm, RouterLink],
  templateUrl: './computer-list.html',
  styleUrl: './computer-list.scss'
})
export class ComputerList implements OnInit {

  private route = inject(ActivatedRoute);
  private computerService = inject(ComputerService);
  private workspaceService = inject(WorkspaceService);
  private toast = inject(ToastService);
  protected readonly auth = inject(AuthService);

  private workspaceId = '';

  workspace = signal<Workspace | null>(null);
  computers = signal<Computer[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('workspaceId');

    if (!id) {
      this.errorMessage.set('Identifiant de la zone introuvable.');
      this.loading.set(false);
      return;
    }

    this.workspaceId = id;

    this.workspaceService.getWorkspaceById(id).subscribe({
      next: (workspace) => this.workspace.set(workspace),
      error: () => {
        this.errorMessage.set('Zone introuvable.');
        this.loading.set(false);
      }
    });

    this.loadComputers();
  }

  loadComputers(): void {
    this.computerService.getComputersByWorkspace(this.workspaceId).subscribe({
      next: (computers) => {
        this.computers.set(computers);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de récupérer les postes.');
        this.loading.set(false);
      }
    });
  }

  deleteComputer(computer: Computer): void {
    if (!confirm(`Voulez-vous vraiment supprimer le poste "${computer.name}" ?`)) {
      return;
    }

    this.computerService.deleteComputer(computer.id).subscribe({
      next: () => {
        this.toast.success(`Poste "${computer.name}" supprimé.`);
        this.loadComputers();
      },
      error: () => this.toast.error(`Impossible de supprimer le poste "${computer.name}".`)
    });
  }
}