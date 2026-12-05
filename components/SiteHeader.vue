<script setup lang="ts">
import type { LegacyNode as LegacyNodeType } from '../domain/page'
import shared from '../content/legacy-shared.json'
const header = shared.header as unknown as LegacyNodeType
</script>

<template>
  <header class="legacy-site-header"><LegacyNode :node="header" /></header>
</template>
