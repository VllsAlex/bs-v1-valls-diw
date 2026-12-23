
<script setup>
import { horarios } from '../data/data.js'
</script>

<template>
  <section id="horario" class="container py-5">

    <!-- Título -->
    <div class="text-center mb-4">
      <h2 class="display-5 fw-bold">Nuestro horario</h2>
      <p class="text-muted">
        ¡Te esperamos durante toda la semana!
      </p>
    </div>

    <!-- Tabla -->
    <div class="table-responsive">
      <table class="table table-striped table-hover text-center">
        <thead class="table-dark">
          <tr>
            <th scope="col">Día</th>
            <th scope="col">Apertura</th>
            <th scope="col">Cierre</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="horario in horarios" :key="horario.dia">
            <td class="fw-semibold">{{ horario.dia }}</td>

            <td>
              {{ horario.apertura || 'Cerrado' }}
            </td>

            <td>
              {{ horario.cierre || 'Cerrado' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>
</template>
