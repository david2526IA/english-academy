/* Evita el destello del tema equivocado antes de que cargue la aplicación. */
try {
  const t = localStorage.getItem('ea-theme');
  if (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.dataset.theme = 'dark';
} catch { /* sin almacenamiento */ }
