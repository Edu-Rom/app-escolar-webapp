import { MateriasService } from './../../services/materias.service';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-eliminar-materia-modal',
  templateUrl: './eliminar-materia-modal.component.html',
  styleUrls: ['./eliminar-materia-modal.component.scss']
})
export class EliminarMateriaModalComponent {

  constructor(
    private materiasService: MateriasService,
    private dialogRef: MatDialogRef<EliminarMateriaModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number }
  ) {}

  cerrar_modal(): void {
    this.dialogRef.close({ isDelete: false });
  }

  eliminarMateria(): void {
    this.materiasService.eliminarMateria(this.data.id).subscribe(
      (response) => {
        console.log('Materia eliminada', response);
        this.dialogRef.close({ isDelete: true });
      },
      (error) => {
        console.error('Error al eliminar materia', error);
        this.dialogRef.close({ isDelete: false });
      }
    );
  }

}
