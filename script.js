const menus = document.querySelectorAll('details');
menus.forEach(d => d.addEventListener('toggle', () => { if (d.open) menus.forEach(o => { if (o !== d) o.open = false }) }));
document.addEventListener('click', e => { menus.forEach(d => { if (!d.contains(e.target)) d.open = false }) });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(d => d.open = false) });
const b = document.getElementById('copiar');
b.addEventListener('click', async() => {
    try {
        await navigator.clipboard.writeText(b.dataset.correo);
        b.textContent = '¡Copiado!'
    } catch { b.textContent = 'Cópialo de abajo' }
    setTimeout(() => b.textContent = 'Copiar correo', 2000)
});