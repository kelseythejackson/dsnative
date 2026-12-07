# Tabs

## Basic

```html
<x-tabs label="Product details">
  <x-tab slot="tab" selected>Overview</x-tab>
  <x-tab slot="tab">Specs</x-tab>
  <x-tab-panel><p>A jacket.</p></x-tab-panel>
  <x-tab-panel><p>280 g.</p></x-tab-panel>
</x-tabs>
```

## With a styled heading

```html
<section>
  <h3 style="margin: 0">Plans</h3>
  <x-tabs label="Plans" activation="manual">
    <x-tab slot="tab">Monthly</x-tab>
    <x-tab-panel><p>€9</p></x-tab-panel>
  </x-tabs>
</section>
```

## Same as basic, reformatted

```html
<x-tabs label="Product details">
<x-tab slot="tab" selected>Overview</x-tab>
<x-tab slot="tab">Specs</x-tab>
<x-tab-panel><p>A jacket.</p></x-tab-panel>
<x-tab-panel><p>280 g.</p></x-tab-panel>
</x-tabs>
```

```js
document.querySelector('x-tabs').addEventListener('x-change', () => {})
```
