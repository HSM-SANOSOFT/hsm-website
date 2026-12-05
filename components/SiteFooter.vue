<script setup lang="ts">
import type { LegacyNode as LegacyNodeType } from '../domain/page'
import shared from '../content/legacy-shared.json'
const footer = shared.footer as unknown as LegacyNodeType
</script>

<template>
  <footer class="legacy-site-footer"><LegacyNode :node="footer" /></footer>
</template>
