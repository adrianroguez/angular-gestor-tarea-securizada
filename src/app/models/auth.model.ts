// Interfaz para la peticion de login
// Define los datos necesarios para iniciar sesion
export interface LoginRequest {
    username: string; // Nombre de usuario
    password: string; // Contrasenia
}

// Interfaz para la respuesta del login
// Define los datos que devuelve el servidor al autenticarse
export interface LoginResponse {
    token: string; // Token JWT recibido
}
