<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const volunteers = ref([
  {
    id: 1,
    name: 'Иванов Иван',
    age: 22,
    directions: 'Кухня',
    leader: 'Ольга Кузьмина',
    medicalContraindications: []
  },
  {
    id: 2,
    name: 'Вересова Елена',
    age: 16,
    directions: 'Кухня',
    leader: 'Ольга Кузьмина',
    medicalContraindications: ['поллиноз', 'астма']
  },
  {
    id: 3,
    name: 'Рубцов Иван',
    age: 32,
    directions: 'КПП',
    leader: 'Андрей Андреев',
    medicalContraindications: ['гастрит']
  },
  {
    id: 4,
    name: 'Петров Петр',
    age: 29,
    directions: 'Освещение',
    leader: 'Андрей Андреев',
    medicalContraindications: []
  },
  {
    id: 5,
    name: 'Федорова Мария',
    age: 17,
    directions: 'Декорации',
    leader: 'Ирина Аллегрова',
    medicalContraindications: []
  }
])

const showMinorsOnly = ref(false)

const filteredVolunteers = computed(() => {
  const allVolunteers = volunteers.value
  const minorsOnly = showMinorsOnly.value

  if (minorsOnly) {
    return allVolunteers.filter(volunteer => volunteer.age < 18)
  }
  return allVolunteers
})

function openVolunteer (volunteer){
  router.push(`/volunteer/${volunteer}`)
}
</script>

<template>
  <div class="container">
    <h1>Список волонтёров</h1>

    <label>
      <input type="checkbox" v-model="showMinorsOnly" />
      Показать только несовершеннолетних
    </label>

    <table class="volunteers-table">
      <thead>
      <tr>
        <th>Имя</th>
        <th>Возраст</th>
        <th>Направление</th>
        <th>Руководитель</th>
        <th>Медицинские противопоказания</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="volunteer in filteredVolunteers" :key="volunteer.id">
        <td><a href="#" @click.prevent="openVolunteer(volunteer.id)">{{ volunteer.name }}</a></td>
        <td>{{ volunteer.age }}</td>
        <td>{{ volunteer.directions }}</td>
        <td>{{ volunteer.leader }}</td>
        <td>
          <span v-if="volunteer.medicalContraindications.length === 0">—</span>
          <ul v-else>
            <li v-for="(item, i) in volunteer.medicalContraindications" :key="i">{{ item }}</li>
          </ul>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.volunteers-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

.volunteers-table th,
.volunteers-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}

.volunteers-table th {
  background-color: #f5f5f5;
}

label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-weight: 500;
}
</style>
