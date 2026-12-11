document.addEventListener("DOMContentLoaded", () => {
  const statusRegion = document.getElementById("status-message");

  function announce(message) {
    if (!statusRegion) return;
    statusRegion.textContent = message;
  }

  const page = document.body.dataset.page;

  /* ========================================================================
     PANTALLA 1: TRABAJADORES (index.html)
     ======================================================================== */
  if (page === "trabajadores") {
    const btnReprogramar = document.getElementById("btn-reprogramar");
    const btnCancelarCita = document.getElementById("btn-cancelar-cita");
    const citaFecha = document.getElementById("cita-fecha");
    const citaEstadoBadge = document.getElementById("cita-estado-badge");

    const formNuevaCita = document.getElementById("form-nueva-cita");
    const selectEspecialidad = document.getElementById("select-especialidad");
    const selectHora = document.getElementById("select-hora");
    const btnConfirmarReserva = document.getElementById("btn-confirmar-reserva");
    const btnNuevaOtra = document.getElementById("btn-nueva-otra");

    const moduloIa = document.getElementById("modulo-ia-horarios");
    const moduloIaDescartado = document.getElementById("modulo-ia-descartado");
    const btnRevisarIa = document.getElementById("btn-revisar-ia");
    const btnDescartarIa = document.getElementById("btn-descartar-ia");
    const btnRestaurarIa = document.getElementById("btn-restaurar-ia");
    const btnRecordatorio = document.getElementById("btn-recordatorio");

    let reprogramada = false;

    if (btnReprogramar) {
      btnReprogramar.addEventListener("click", () => {
        reprogramada = !reprogramada;
        if (reprogramada) {
          citaFecha.textContent = "Sábado 15 Dic · 10:00 AM";
          citaEstadoBadge.textContent = "Reprogramada con éxito";
          btnReprogramar.textContent = "Volver al horario original";
          announce("Cita #9104 reprogramada en 1 clic para el Sábado 15 Dic a las 10:00 AM.");
        } else {
          citaFecha.textContent = "Viernes 14 Dic · 6:30 PM";
          citaEstadoBadge.textContent = "Registro exitoso 09:42 AM";
          btnReprogramar.textContent = "Reprogramar en 1 clic";
          announce("Se restauró el horario original de la cita #9104: Viernes 14 Dic · 6:30 PM.");
        }
      });
    }

    if (btnCancelarCita) {
      btnCancelarCita.addEventListener("click", () => {
        citaEstadoBadge.textContent = "Cita cancelada";
        citaEstadoBadge.classList.remove("badge-success");
        citaEstadoBadge.classList.add("badge-muted");
        btnReprogramar.disabled = true;
        btnReprogramar.classList.add("btn-disabled");
        btnCancelarCita.disabled = true;
        btnCancelarCita.classList.add("btn-disabled");
        announce("La cita #9104 fue cancelada. Puedes agendar una nueva atención en el formulario.");
      });
    }

    if (formNuevaCita) {
      formNuevaCita.addEventListener("submit", (event) => {
        event.preventDefault();
        if (btnConfirmarReserva.disabled) return;

        const esp = selectEspecialidad.value;
        const hora = selectHora.value;

        // Prevención de doble envío
        btnConfirmarReserva.disabled = true;
        btnConfirmarReserva.classList.add("btn-disabled");
        btnConfirmarReserva.textContent = "Reserva confirmada (No duplicar)";
        btnNuevaOtra.classList.remove("hidden");

        announce(`Nueva cita confirmada: ${esp} el ${hora}. Botón bloqueado para evitar duplicados.`);
      });
    }

    if (btnNuevaOtra) {
      btnNuevaOtra.addEventListener("click", () => {
        btnConfirmarReserva.disabled = false;
        btnConfirmarReserva.classList.remove("btn-disabled");
        btnConfirmarReserva.textContent = "3. Confirmar reserva";
        btnNuevaOtra.classList.add("hidden");
        selectEspecialidad.focus();
        announce("Formulario habilitado para agendar una nueva atención.");
      });
    }

    if (btnRevisarIa) {
      btnRevisarIa.addEventListener("click", () => {
        selectEspecialidad.value = "Chequeo Preventivo - Sede Miraflores";
        selectHora.value = "Lunes 17 Dic · 6:30 PM";
        if (btnConfirmarReserva.disabled) {
          btnNuevaOtra.click();
        }
        selectEspecialidad.focus();
        announce("Sugerencia de IA cargada en el formulario. Revisa los datos y pulsa Confirmar reserva.");
      });
    }

    if (btnDescartarIa) {
      btnDescartarIa.addEventListener("click", () => {
        moduloIa.classList.add("hidden");
        moduloIaDescartado.classList.remove("hidden");
        announce("Sugerencia de IA descartada. Mantiene control manual de tus reservas.");
      });
    }

    if (btnRestaurarIa) {
      btnRestaurarIa.addEventListener("click", () => {
        moduloIaDescartado.classList.add("hidden");
        moduloIa.classList.remove("hidden");
        announce("Sugerencia de IA restaurada.");
      });
    }

    if (btnRecordatorio) {
      btnRecordatorio.addEventListener("click", () => {
        const activo = btnRecordatorio.getAttribute("aria-pressed") === "true";
        btnRecordatorio.setAttribute("aria-pressed", String(!activo));
        btnRecordatorio.textContent = !activo
          ? "Recordatorio activado: Jue 8:00 PM"
          : "Recordatorio: Jue 8:00 PM";
        announce(
          !activo
            ? "Recordatorio activado para el jueves a las 8:00 PM (ayuno de 8 horas)."
            : "Recordatorio desactivado."
        );
      });
    }
  }

  /* ========================================================================
     PANTALLA 2: FAMILIA (familia.html)
     ======================================================================== */
  if (page === "familia") {
    const profileButtons = document.querySelectorAll("[data-profile]");
    const btnReservarFamilia = document.getElementById("btn-reservar-familia");
    const btnPrivacidad = document.getElementById("btn-privacidad");
    const panelPrivacidad = document.getElementById("panel-privacidad");
    const btnVerPorQue = document.getElementById("btn-ver-por-que");
    const detalleOpiniones = document.getElementById("detalle-opiniones-ia");
    const priorityButtons = document.querySelectorAll("[data-priority]");
    const colSanIsidro = document.getElementById("col-san-isidro");
    const colSurco = document.getElementById("col-surco");

    const confirmBox = document.getElementById("confirmacion-familia");
    const confirmTexto = document.getElementById("confirmacion-familia-texto");
    const btnConfirmarFinal = document.getElementById("btn-confirmar-familia-final");
    const btnCancelarFinal = document.getElementById("btn-cancelar-familia-final");

    let perfilActivo = "Ana";

    profileButtons.forEach((button) => {
      button.addEventListener("click", () => {
        perfilActivo = button.dataset.profile;
        profileButtons.forEach((btn) => {
          const isCurrent = btn === button;
          btn.classList.toggle("is-active", isCurrent);
          btn.setAttribute("aria-pressed", String(isCurrent));
        });
        btnReservarFamilia.textContent = `Reservar para ${perfilActivo}`;
        confirmBox.classList.add("hidden");
        announce(`Perfil cambiado a ${button.textContent.trim()}. Botón de reserva actualizado.`);
      });
    });

    if (btnPrivacidad) {
      btnPrivacidad.addEventListener("click", () => {
        const expanded = btnPrivacidad.getAttribute("aria-expanded") === "true";
        btnPrivacidad.setAttribute("aria-expanded", String(!expanded));
        panelPrivacidad.classList.toggle("hidden", expanded);
        announce(
          !expanded
            ? "Mostrando detalles de privacidad y datos compartidos."
            : "Detalles de privacidad ocultos."
        );
      });
    }

    if (btnVerPorQue) {
      btnVerPorQue.addEventListener("click", () => {
        const expanded = btnVerPorQue.getAttribute("aria-expanded") === "true";
        btnVerPorQue.setAttribute("aria-expanded", String(!expanded));
        detalleOpiniones.classList.toggle("hidden", expanded);
        announce(
          !expanded
            ? "Explicación del resumen de opiniones IA desplegada."
            : "Explicación del resumen de opiniones IA oculta."
        );
      });
    }

    priorityButtons.forEach((chip) => {
      chip.addEventListener("click", () => {
        const prioridad = chip.dataset.priority;

        priorityButtons.forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        document.querySelectorAll(".compare-table tbody tr").forEach((row) => {
          row.classList.toggle("row-highlight", row.dataset.row === prioridad);
        });

        if (prioridad === "costo") {
          colSanIsidro.classList.remove("col-highlight");
          colSurco.classList.add("col-highlight");
          announce("Prioridad: Menor costo. Sede Surco tiene menor tarifa (S/ 70.00), pero sin cupo hoy.");
        } else if (prioridad === "distancia") {
          colSanIsidro.classList.add("col-highlight");
          colSurco.classList.remove("col-highlight");
          announce("Prioridad: Más cercana. Sede San Isidro está a 1.5 km y tiene cupos hoy.");
        } else {
          colSanIsidro.classList.add("col-highlight");
          colSurco.classList.remove("col-highlight");
          announce("Prioridad: Cupos disponibles hoy. Sede San Isidro es la opción recomendada.");
        }
      });
    });

    if (btnReservarFamilia) {
      btnReservarFamilia.addEventListener("click", () => {
        confirmTexto.textContent = `¿Confirmas la reserva en Sede San Isidro (S/ 85.00, cupo hoy) para ${perfilActivo}?`;
        confirmBox.classList.remove("hidden");
        btnConfirmarFinal.focus();
        announce(`Paso de confirmación abierto para reservar en Sede San Isidro para ${perfilActivo}.`);
      });
    }

    if (btnConfirmarFinal) {
      btnConfirmarFinal.addEventListener("click", () => {
        confirmBox.classList.add("hidden");
        announce(`Reserva confirmada con éxito para ${perfilActivo} en Sede San Isidro.`);
      });
    }

    if (btnCancelarFinal) {
      btnCancelarFinal.addEventListener("click", () => {
        confirmBox.classList.add("hidden");
        announce("Reserva cancelada antes de confirmar. Puedes seguir comparando sedes.");
      });
    }
  }

  /* ========================================================================
     PANTALLA 3: INCLUSIVO (inclusivo.html)
     ======================================================================== */
  if (page === "inclusivo") {
    const btnTextoGrande = document.getElementById("btn-texto-grande");
    const btnAcompanante = document.getElementById("btn-acompanante");
    const btnHablarVoz = document.getElementById("btn-hablar-voz");
    const btnAnalizarPedido = document.getElementById("btn-analizar-pedido");
    const inputPedido = document.getElementById("input-pedido");
    const inputConfirmacion = document.getElementById("input-confirmacion-ia");
    const btnAceptarEntendido = document.getElementById("btn-aceptar-entendido");
    const btnLimpiarEntendido = document.getElementById("btn-limpiar-entendido");
    const btnQueSignifica = document.getElementById("btn-que-significa");
    const explicacionDoppler = document.getElementById("explicacion-doppler");
    const btnPasoVolver = document.getElementById("btn-paso-volver");
    const btnPasoContinuar = document.getElementById("btn-paso-continuar");
    const indicadorPaso = document.getElementById("indicador-paso");

    let pasoActual = 1;

    if (btnTextoGrande) {
      btnTextoGrande.addEventListener("click", () => {
        const activo = document.documentElement.classList.toggle("large-text");
        btnTextoGrande.setAttribute("aria-pressed", String(activo));
        btnTextoGrande.textContent = activo ? "Texto normal (A-)" : "Aumentar texto (A+)";
        announce(activo ? "Modo de texto grande activado en toda la pantalla." : "Tamaño de texto restaurado.");
      });
    }

    if (btnAcompanante) {
      btnAcompanante.addEventListener("click", () => {
        const activo = btnAcompanante.getAttribute("aria-pressed") === "true";
        const nuevoEstado = !activo;
        btnAcompanante.setAttribute("aria-pressed", String(nuevoEstado));
        btnAcompanante.classList.toggle("btn-accent-active", nuevoEstado);
        btnAcompanante.classList.toggle("btn-light-outline", !nuevoEstado);
        btnAcompanante.textContent = nuevoEstado
          ? "Modo Acompañante Familiar: Activo"
          : "Modo Acompañante Familiar: Inactivo";
        announce(
          nuevoEstado
            ? "Modo Acompañante Familiar activado. Un familiar autorizado recibirá copia de las indicaciones."
            : "Modo Acompañante Familiar desactivado."
        );
      });
    }

    if (btnHablarVoz) {
      btnHablarVoz.addEventListener("click", () => {
        const textoSimulado = "Quiero revisar mi presión arterial mañana temprano";
        inputPedido.value = textoSimulado;
        inputConfirmacion.value =
          "Motivo: Control de presión arterial | Horario preferido: Mañana temprano (8:00 AM - 10:00 AM)";
        announce("Dictado por voz simulado completado. Revisa el texto antes de continuar.");
      });
    }

    if (btnAnalizarPedido) {
      btnAnalizarPedido.addEventListener("click", () => {
        const texto = inputPedido.value.trim();
        if (!texto) {
          announce("Por favor escribe o dicta qué necesitas consultar antes de analizar.");
          inputPedido.focus();
          return;
        }
        inputConfirmacion.value = `Pedido entendido por IA: "${texto}". Sugerencia: Cita de Medicina General en horario de mañana.`;
        inputConfirmacion.focus();
        announce("Pedido analizado. Por favor revisa o corrige el resumen editable antes de aceptar.");
      });
    }

    if (btnAceptarEntendido) {
      btnAceptarEntendido.addEventListener("click", () => {
        announce("Confirmaste tu pedido correctamente. Guardado automático actualizado.");
      });
    }

    if (btnLimpiarEntendido) {
      btnLimpiarEntendido.addEventListener("click", () => {
        inputPedido.value = "";
        inputConfirmacion.value = "";
        inputPedido.focus();
        announce("Campos limpiados. Puedes escribir o dictar tu consulta nuevamente.");
      });
    }

    if (btnQueSignifica) {
      btnQueSignifica.addEventListener("click", () => {
        const expanded = btnQueSignifica.getAttribute("aria-expanded") === "true";
        btnQueSignifica.setAttribute("aria-expanded", String(!expanded));
        explicacionDoppler.classList.toggle("hidden", expanded);
        announce(
          !expanded
            ? "Explicación sencilla de Ecografía Doppler mostrada."
            : "Explicación de Ecografía Doppler oculta."
        );
      });
    }

    if (btnPasoContinuar) {
      btnPasoContinuar.addEventListener("click", () => {
        pasoActual = 2;
        indicadorPaso.textContent = "Atención Guiada (Paso 2 de 2 - Guardado automático activo)";
        announce("Avanzaste al Paso 2 de 2. Tus datos y confirmaciones están guardados.");
      });
    }

    if (btnPasoVolver) {
      btnPasoVolver.addEventListener("click", () => {
        pasoActual = 1;
        indicadorPaso.textContent = "Atención Guiada (Paso 1 de 2 - Guardado automático activo)";
        announce("Regresaste al Paso 1 de 2. Ningún dato se ha perdido.");
      });
    }
  }
});