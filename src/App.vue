<script setup>
import { ref, onMounted } from 'vue';
import { WSClientRoom } from 'wsmini';
const WS_URL = import.meta.env.VITE_WS_URL

const dataExpress = ref('')
const dataWsmini = ref('')

onMounted(async () => {
  const wsClient = new WSClientRoom(WS_URL);
  await wsClient.connect()

  const res = await fetch('/api/');
  dataExpress.value = await res.text();
  dataWsmini.value = await wsClient.rpc('hello');
})
</script>

<template>
  <h1>Chat</h1>
  <p>{{ dataExpress }}</p>
  <p>{{ dataWsmini }}</p>
</template>