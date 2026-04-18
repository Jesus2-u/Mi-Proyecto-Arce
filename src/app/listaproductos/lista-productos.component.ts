import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../services/producto.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './lista-productos.component.html',
  styleUrl: './lista-productos.component.css'
})
export class ListaProductosComponent implements OnInit {

  productos: any[] = [];
  filtroId: number | null = null;

  constructor(
    private service: ProductoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargar();

    this.router.events.subscribe(() => {
      this.cargar();
    });
  }

  cargar() {
    this.service.listar().subscribe((data: any) => {
      this.productos = data;
    });
  }

  buscarPorId() {
    if (!this.filtroId) {
      this.cargar();
      return;
    }

    this.service.buscarPorId(this.filtroId).subscribe({
      next: (data: any) => {
        this.productos = [data];
      },
      error: () => {
        alert('Producto no encontrado');
        this.cargar();
      }
    });
  }

  eliminar(id: number) {
    if (!confirm('¿Seguro que quieres eliminar?')) return;

    this.service.eliminar(id).subscribe({
      next: () => {
        this.cargar();
        location.reload();
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
      }
    });
  }

  editar(id: number) {
    this.router.navigate(['/nuevo', id]);
  }
}