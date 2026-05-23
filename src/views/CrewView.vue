<template>
  <div>
    <h2 class="mb-4">👨‍✈️ Екіпаж</h2>

    <div class="card shadow-sm mb-4">
      <div class="card-header bg-light fw-semibold">
        {{ editing ? '✏️ Редагувати' : '➕ Новий член екіпажу' }}
      </div>
      <div class="card-body row g-3">
        <div class="col-md-4">
          <label class="form-label">ПІБ</label>
          <input v-model="form.fullName" class="form-control" placeholder="Іван Петренко" />
        </div>
        <div class="col-md-3">
          <label class="form-label">Роль</label>
          <select v-model="form.role" class="form-select">
            <option value="PILOT">Пілот</option>
            <option value="NAVIGATOR">Штурман</option>
            <option value="RADIO_OPERATOR">Радист</option>
            <option value="STEWARDESS">Стюардеса</option>
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label">Номер ліцензії</label>
          <input v-model="form.licenseNumber" class="form-control" placeholder="UA-2024-001" />
        </div>
        <div class="col-md-2 d-flex align-items-end">
          <button @click="save" class="btn btn-success w-100">
            {{ editing ? '💾 Зберегти' : '➕ Додати' }}
          </button>
        </div>
        <div v-if="editing" class="col-12">
          <button @click="cancelEdit" class="btn btn-secondary">✖ Скасувати</button>
        </div>
      </div>
    </div>

    <table class="table table-striped align-middle">
      <thead class="table-dark">
        <tr><th>ID</th><th>ПІБ</th><th>Роль</th><th>Ліцензія</th><th>Доступний</th><th>Дії</th></tr>
      </thead>
      <tbody>
        <tr v-for="m in crew" :key="m.id">
          <td class="text-muted">{{ m.id }}</td>
          <td>{{ m.fullName }}</td>
          <td><span class="badge bg-secondary">{{ roleLabel(m.role) }}</span></td>
          <td>{{ m.licenseNumber || '—' }}</td>
          <td>{{ m.available ? '✅' : '❌' }}</td>
          <td>
            <button @click="startEdit(m)" class="btn btn-sm btn-warning me-1">✏️</button>
            <button @click="remove(m.id)" class="btn btn-sm btn-danger">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { crewService } from '../services/api'

const crew = ref([])
const editing = ref(null)
const blank = () => ({ fullName: '', role: 'PILOT', licenseNumber: '', available: true })
const form = ref(blank())

const load = async () => { crew.value = (await crewService.getAll()).data }

const save = async () => {
  editing.value
    ? await crewService.update(editing.value.id, form.value)
    : await crewService.create(form.value)
  cancelEdit()
  load()
}

const startEdit = (m) => { editing.value = m; form.value = { ...m } }
const cancelEdit = () => { editing.value = null; form.value = blank() }

const remove = async (id) => {
  if (!confirm('Видалити?')) return
  await crewService.delete(id)
  load()
}

const roleLabel = (r) => ({
  PILOT: '✈️ Пілот',
  NAVIGATOR: '🧭 Штурман',
  RADIO_OPERATOR: '📡 Радист',
  STEWARDESS: '🧑‍✈️ Стюардеса'
})[r] || r

onMounted(load)
</script>