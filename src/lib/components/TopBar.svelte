<script>
  // Barra superior de contacto: teléfonos, horarios y botón de turnos por WhatsApp.
  import Icono from './Icono.svelte'; //probar el strong dentro de el $props() de iconos para hacer el tamaño dinamico
  import { WHATSAPP_TURNOS_LA_PLATA, WHATSAPP_CONSULTAS_LAPLATA, PORTAL_WEB } from '$lib/datos.js';
  // "onturnos" es un callback recibido del padre: abre el modal de turnos online.
  let { onturnos } = $props();
</script>

<div class="topbar">
  <div class="contenedor fila">
    <span><Icono nombre="telefono" tam={16}/><b>La Plata: 221 425-7412</b></span>
    <span><Icono nombre="telefono" tam={16} /><b>Florencio Varela: (011) 4237-5458</b></span>
    <!-- <span class="oculto-movil"><Icono nombre="reloj" tam={16} /><b>Lun a Vie 8-20 hs·Sáb 8-12 hs</b></span> -->
    <span class="acciones">
      <a class="btn whatsapp chico" href={WHATSAPP_TURNOS_LA_PLATA} target="_blank" rel="noopener"><Icono nombre="whatsapp" tam={16} /> Turnos WhatsApp</a>
      <a class="btn whatsapp chico" href={WHATSAPP_CONSULTAS_LAPLATA} target="_blank" rel="noopener"><Icono nombre="whatsapp" tam={16} /> Consultas WhatsApp</a>
      <a class="btn chico portal" href={PORTAL_WEB}>Portal pacientes</a>
    </span>
  </div>
</div>

<style>
  .topbar { background: var(--primario); color: var(--blanco); font-size: 0.8rem; padding-block: 0.5rem; }
  .fila { display: flex; justify-content: space-between; align-items: center; gap: 0.4rem; flex-wrap: wrap;}
  span { color: var(--secundario); display: inline-flex; align-items: center; gap: 0.4rem;}
  .acciones { gap: 0.5rem; }
  .chico { padding: 0.35rem 0.75rem; font-size: 0.72rem; display: inline-flex; align-items: center; gap: 0.35rem; white-space: nowrap;}
  .portal { background: var(--primario-oscuro); padding: 0.35rem 0.75rem; font-size: 0.72rem; display: inline-flex; align-items: center; gap: 0.35rem; white-space: nowrap;}
  @media (max-width: 800px) { .oculto-movil { display: none; } }
</style>
