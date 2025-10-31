document.addEventListener('DOMContentLoaded', () => {
  // Empleados
  const formEmpleado = document.getElementById('formEmpleado');
  if (formEmpleado) {
    formEmpleado.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        nombre: formEmpleado.nombre.value,
        apellido: formEmpleado.apellido.value,
        correo: formEmpleado.correo.value,
        fechaIngreso: formEmpleado.fechaIngreso.value
      };
      axios.post('http://localhost:3000/empleados', datos)
        .then(() => alert('Empleado guardado con éxito'))
        .catch(() => alert('Error al guardar empleado'));
    });
  }

  // Contratos
  const formContrato = document.getElementById('formContrato');
  if (formContrato) {
    formContrato.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        tipo: formContrato.tipo.value,
        inicio: formContrato.inicio.value,
        fin: formContrato.fin.value
      };
      axios.post('http://localhost:3000/contratos', datos)
        .then(() => alert('Contrato guardado con éxito'))
        .catch(() => alert('Error al guardar contrato'));
    });
  }

  // Asistencia
  const formAsistencia = document.getElementById('formAsistencia');
  if (formAsistencia) {
    formAsistencia.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        empleadoId: formAsistencia.empleadoId.value,
        fecha: formAsistencia.fecha.value,
        entrada: formAsistencia.entrada.value,
        salida: formAsistencia.salida.value
      };
      axios.post('http://localhost:3000/asistencia', datos)
        .then(() => alert('Asistencia registrada'))
        .catch(() => alert('Error al registrar asistencia'));
    });
  }

  // Horarios
  const formHorario = document.getElementById('formHorario');
  if (formHorario) {
    formHorario.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        empleadoId: formHorario.empleadoId.value,
        dia: formHorario.dia.value,
        entrada: formHorario.entrada.value,
        salida: formHorario.salida.value
      };
      axios.post('http://localhost:3000/horarios', datos)
        .then(() => alert('Horario guardado'))
        .catch(() => alert('Error al guardar horario'));
    });
  }

  // Nómina
  const formNomina = document.getElementById('formNomina');
  if (formNomina) {
    formNomina.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        empleadoId: formNomina.empleadoId.value,
        salarioBase: formNomina.salarioBase.value,
        bonificaciones: formNomina.bonificaciones.value,
        deducciones: formNomina.deducciones.value
      };
      axios.post('http://localhost:3000/nomina', datos)
        .then(() => alert('Nómina registrada'))
        .catch(() => alert('Error al registrar nómina'));
    });
  }

  // Licencias
  const formLicencia = document.getElementById('formLicencia');
  if (formLicencia) {
    formLicencia.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        empleadoId: formLicencia.empleadoId.value,
        tipo: formLicencia.tipo.value,
        inicio: formLicencia.inicio.value,
        fin: formLicencia.fin.value
      };
      axios.post('http://localhost:3000/licencias', datos)
        .then(() => alert('Licencia solicitada'))
        .catch(() => alert('Error al solicitar licencia'));
    });
  }

  // Vacaciones
  const formVacaciones = document.getElementById('formVacaciones');
  if (formVacaciones) {
    formVacaciones.addEventListener('submit', function (e) {
      e.preventDefault();
      const datos = {
        empleadoId: formVacaciones.empleadoId.value,
        inicio: formVacaciones.inicio.value,
        fin: formVacaciones.fin.value
      };
      axios.post('http://localhost:3000/vacaciones', datos)
        .then(() => alert('Vacaciones solicitadas'))
        .catch(() => alert('Error al solicitar vacaciones'));
    });
  }
}); 
