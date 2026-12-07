export function verificar(cita) {
    return Object.values(cita).every(campo => campo.trim() !== "");
}