
<script setup>
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
    <div class="container">

      <a class="navbar-brand fw-bold" href="#inicio">
        Café Aroma
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menuPrincipal"
        aria-controls="menuPrincipal"
        aria-expanded="false"
        aria-label="Abrir o cerrar el menú"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="menuPrincipal">
        <ul class="navbar-nav ms-auto gap-lg-3">

          <li class="nav-item">
            <a class="nav-link" href="#inicio">Inicio</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#carta">Carta</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#horario">Horario</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#contacto">Contacto</a>
          </li>

        </ul>
      </div>

    </div>
  </nav>
</template>
