<script>
  export let count = 0;
  $: doubled = count * 2;
</script>

<button on:click={() => count++}>Count: {doubled}</button>
<img src="/logo.png" />

<style>
  button {
    background: #3b82f6;
  }
</style>
