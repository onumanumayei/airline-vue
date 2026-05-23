<template>
  <div class="text-center py-5">
    <h1 class="display-5 fw-bold">✈️ Система управління авіакомпанією</h1>
    <p class="lead text-muted">Варіант 10 — рейси та екіпаж</p>
    <div class="row justify-content-center mt-5 g-4">
      <div class="col-md-4">
        <div class="card shadow p-4 text-center">
          <div style="font-size:3rem">🛫</div>
          <h4 class="mt-3">Рейси</h4>
          <p class="text-muted">Перегляд, додавання, редагування, видалення</p>
          <RouterLink to="/flights" class="btn btn-primary">Відкрити →</RouterLink>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card shadow p-4 text-center">
          <div style="font-size:3rem">👨‍✈️</div>
          <h4 class="mt-3">Екіпаж</h4>
          <p class="text-muted">Управління пілотами та стюардесами</p>
          <RouterLink to="/crew" class="btn btn-primary">Відкрити →</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>