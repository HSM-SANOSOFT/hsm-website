<script setup lang="ts">
const height = ref('')
const weight = ref('')
const result = ref('')

function calculate() {
  const cm = Number(height.value)
  const kg = Number(weight.value)
  if (!Number.isFinite(cm) || cm <= 0 || !Number.isFinite(kg) || kg <= 0) {
    result.value = 'Ingresa una altura y un peso mayores que cero.'
    return
  }
  result.value = `Tu IMC es ${(kg / (cm / 100) ** 2).toFixed(1)}`
}
</script>

<template>
  <div class="elementor-element elementor-element-78593aa elementor-widget elementor-widget-metform" data-id="78593aa">
    <div class="elementor-widget-container">
      <div id="mf-response-props-id-1214" class="mf_slide_direction_horizontal no mf-scroll-top-no">
        <div class="formpicker_warper formpicker_warper_editable">
          <div class="mf-widget-container">
            <div id="metform-wrap-78593aa-1214" class="mf-form-wrapper">
              <div class="legacy-bmi-calculator">
                <label for="bmi-height">Altura (cm)</label>
                <input id="bmi-height" v-model="height" type="number" min="0" step="any" inputmode="decimal">
                <label for="bmi-weight">Peso (kg)</label>
                <input id="bmi-weight" v-model="weight" type="number" min="0" step="any" inputmode="decimal">
                <button type="button" @click="calculate">Calcula tu IMC</button>
                <output role="status" aria-live="polite">{{ result }}</output>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.legacy-bmi-calculator { display: grid; gap: 8px; padding: 8px; color: #fff; background: #13448c; }
.legacy-bmi-calculator input { width: 100%; min-width: 0; padding: 6px; background: #fff; color: #142c50; border: 1px solid #a5b8d1; }
.legacy-bmi-calculator button { padding: 8px; color: #13448c; background: #fff; border: 0; cursor: pointer; }
.legacy-bmi-calculator button:focus-visible, .legacy-bmi-calculator input:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.legacy-bmi-calculator output:empty { display: none; }
</style>
