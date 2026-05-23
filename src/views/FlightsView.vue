<template>
  <div>
    <h2 class="mb-4">🛫 Рейси</h2>

    <div class="card shadow-sm mb-4">
      <div class="card-header bg-light fw-semibold">
        {{ editing ? '✏️ Редагувати рейс' : '➕ Новий рейс' }}
      </div>
      <div class="card-body row g-3">
        <div class="col-md-2">
          <label class="form-label">Номер рейсу</label>
          <input v-model="form.flightNumber" class="form-control" placeholder="PS101" />
        </div>
        <div class="col-md-2">
          <label class="form-label">Звідки</label>
          <input v-model="form.departureCity" class="form-control" placeholder="Київ" />
        </div>
        <div class="col-md-2">
          <label class="form-label">Куди</label>
          <input v-model="form.arrivalCity" class="form-control" placeholder="Варшава" />
        </div>
        <div class="col-md-2">
          <label class="form-label">Відправлення</label>
          <input v-model="form.departureTime" type="datetime-local" class="form-control" />
        </div>
        <div class="col-md-2">
          <label class="form-label">Прибуття</label>
          <input v-model="form.arrivalTime" type="datetime-local" class="form-control" />
        </div>
        <div class="col-md-1">
          <label class="form-label">Статус</label>
          <select v-model="form.status" class="form-select">
            <option value="SCHEDULED">Заплановано</option>
            <option value="DEPARTED">Відправлено</option>
            <option value="CANCELLED">Скасовано</option>
          </select>
        </div>
        <div class="col-md-1 d-flex align-items-end">
          <button @click="save" class="btn btn-success w-100">
            {{ editing ? '💾' : '➕' }}
          </button>
        </div>
        <div v-if="editing" class="col-12">
          <button @click="cancelEdit" class="btn btn-secondary">✖ Скасувати</button>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center py-3">
      <div class="spinner-border text-primary"></div>
    </div>
    <div v-else-if="flights.length === 0" class="alert alert-info">
      Рейсів ще немає. Додайте перший!
    </div>
    <table v-else class="table table-striped table-hover align-middle">
      <thead class="table-primary">
        <tr>
          <th>ID</th><th>Номер</th><th>Звідки</th><th>Куди</th>
          <th>Відправлення</th><th>Прибуття</th><th>Статус</th><th>Дії</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in flights" :key="f.id">
          <td class="text-muted">{{ f.id }}</td>
          <td><strong>{{ f.flightNumber }}</strong></td>
          <td>{{ f.departureCity }}</td>
          <td>{{ f.arrivalCity }}</td>
          <td>{{ fmt(f.departureTime) }}</td>
          <td>{{ fmt(f.arrivalTime) }}</td>
          <td>
            <span :class="badge(f.status)" class="badge">{{ label(f.status) }}</span>
          </td>
          <td>
            <button @click="startEdit(f)" class="btn btn-sm btn-warning me-1">✏️</button>
            <button @click="remove(f.id)" class="btn btn-sm btn-danger">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { flightService } from '../services/api'

const flights = ref([])
const loading = ref(false)
const editing = ref(null)

const blank = () => ({
  flightNumber: '', departureCity: '', arrivalCity: '',
  departureTime: '', arrivalTime: '', status: 'SCHEDULED'
})
const form = ref(blank())

const load = async () => {
  loading.value = true
  flights.value = (await flightService.getAll()).data
  loading.value = false
}

const save = async () => {
  const payload = {
    ...form.value,
    departureTime: form.value.departureTime ? form.value.departureTime + ':00' : null,
    arrivalTime:   form.value.arrivalTime   ? form.value.arrivalTime   + ':00' : null
  }
  if (editing.value) {
    await flightService.update(editing.value.id, payload)
  } else {
    await flightService.create(payload)
  }
  cancelEdit()
  load()
}

const startEdit = (f) => {
  editing.value = f
  form.value = {
    ...f,
    departureTime: f.departureTime?.slice(0, 16) || '',
    arrivalTime:   f.arrivalTime?.slice(0, 16)   || ''
  }
}

const cancelEdit = () => { editing.value = null; form.value = blank() }

const remove = async (id) => {
  if (!confirm('Видалити рейс?')) return
  await flightService.delete(id)
  load()
}

const fmt = (dt) => dt ? new Date(dt).toLocaleString('uk-UA') : '—'

const badge = (s) => ({
  'bg-success': s === 'SCHEDULED',
  'bg-primary': s === 'DEPARTED',
  'bg-danger':  s === 'CANCELLED'
})

const label = (s) => ({
  SCHEDULED: '📅 Заплановано',
  DEPARTED:  '🛫 Відправлено',
  CANCELLED: '❌ Скасовано'
})[s]

onMounted(load)
</script>