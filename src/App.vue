<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
    <div class="container">
      <span class="navbar-brand fw-bold">✈️ АвіаСистема</span>
      <div class="navbar-nav">
        <RouterLink class="nav-link text-white" to="/">Головна</RouterLink>
        <RouterLink class="nav-link text-white" to="/flights">Рейси</RouterLink>
        <RouterLink class="nav-link text-white" to="/crew">Екіпаж</RouterLink>
      </div>
    </div>
  </nav>
  <div class="container">
    <RouterView />
  </div>
</template>