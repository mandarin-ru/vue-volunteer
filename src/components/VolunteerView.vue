<script setup>
import { ref, watch } from "vue"

const props = defineProps({
  volunteer: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["update"])

const editable = ref({ ...props.volunteer })

const isEdit = ref(false)

function save() {
  emit("update", editable.value)
  isEdit.value = false
}
</script>

<template>
  <div class="volunteer-detail">

    <img :src="editable.avatar" class="avatar" alt="" />

    <template v-if="!isEdit">
      <h1>{{ editable.name }}</h1>
      <p><strong>Возраст:</strong> {{ editable.age }}</p>
      <p><strong>Город:</strong> {{ editable.city }}</p>
      <p><strong>Телефон:</strong> {{ editable.phone }}</p>
      <p><strong>Email:</strong> {{ editable.email }}</p>

      <h3>Навыки:</h3>
      <ul>
        <li v-for="skill in editable.skills" :key="skill">{{ skill }}</li>
      </ul>

      <h3>О себе:</h3>
      <p>{{ editable.bio }}</p>

      <button @click="isEdit = true">Редактировать</button>
    </template>

    <!-- режим редактирования -->
    <template v-else>
      <h1>
        <input v-model="editable.name" placeholder="Имя" />
      </h1>

      <label>Возраст: <input v-model="editable.age" type="number" /></label>
      <label>Город: <input v-model="editable.city" /></label>
      <label>Телефон: <input v-model="editable.phone" /></label>
      <label>Email: <input v-model="editable.email" /></label>

      <label>О себе:
        <textarea v-model="editable.bio"></textarea>
      </label>

      <button @click="save">Сохранить</button>
      <button @click="isEdit = false">Отмена</button>
    </template>
  </div>
</template>
