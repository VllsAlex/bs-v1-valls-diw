
<script setup>
import { contacto } from '../data/data.js'
</script>

<template>
  <section id="contacto" class="container py-5">

    <!-- Título -->
    <div class="text-center mb-5">
      <h2 class="display-5 fw-bold">Dónde encontrarnos</h2>
      <p class="text-muted">
        Ven a visitarnos, estaremos encantados de recibirte.
      </p>
    </div>

    <div class="row g-4 align-items-center">

      <!-- Información de contacto -->
      <div class="col-12 col-md-5">

        <div class="mb-4">
          <h5 class="fw-bold">Dirección</h5>
          <p>{{ contacto.direccion }}</p>
        </div>

        <div class="mb-4">
          <h5 class="fw-bold">Teléfono</h5>
          <p>{{ contacto.telefono }}</p>
        </div>

        <div class="mb-4">
          <h5 class="fw-bold">Correo electrónico</h5>
          <p>{{ contacto.email }}</p>
        </div>

      </div>

      <!-- Mapa -->
      <div class="col-12 col-md-7">
        <iframe
          :src="contacto.mapa"
          width="100%"
          height="350"
          style="border: 0;"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Ubicación de Café Aroma"
        ></iframe>
      </div>

    </div>

  </section>
</template>
