# Icons

## Icon in a slot

```html
<x-button variant="primary">
  <svg slot="start" viewBox="0 0 16 16" aria-hidden="true"><g><path d="M2 8h12"/><circle cx="8" cy="8" r="2"/></g></svg>
  Save
</x-button>
```

## Icon outside a component

```html
<p><svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16"/></svg></p>
<x-button>Go</x-button>
```

## Not just drawing

```html
<x-button><svg slot="start" viewBox="0 0 16 16"><foreignObject width="16" height="16"></foreignObject></svg>Go</x-button>
```
