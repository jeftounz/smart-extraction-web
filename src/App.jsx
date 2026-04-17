import { useState } from 'react';
import { loginUser } from './api';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Llamamos a nuestro backend en Docker
      const data = await loginUser(username, password);
      
      // Guardamos el token de seguridad en el navegador
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      
      console.log("¡Tokens recibidos!", data);
      setIsLoggedIn(true);
      
    } catch (err) {
      console.error(err);
      setError('Credenciales inválidas o servidor inactivo.');
    } finally {
      setIsLoading(false);
    }
  };

  // Si el login fue exitoso, mostramos un mensaje de bienvenida
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center bg-slate-900 p-8 rounded-xl border border-green-500 shadow-lg shadow-green-900/20">
          <span className="text-4xl block mb-4">🎉</span>
          <h2 className="text-2xl font-bold text-white">¡Conexión Exitosa!</h2>
          <p className="text-green-400 mt-2">Ya tienes tu Token JWT. El Dashboard va aquí.</p>
        </div>
      </div>
    );
  }

  // Si no, mostramos el formulario
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 rounded-xl shadow-2xl border border-slate-800 p-8">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4 border border-slate-700 shadow-inner">
            <span className="text-2xl">🤖</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Smart Extraction AI</h1>
          <p className="text-slate-400 mt-2 text-sm">Ingresa tus credenciales de administrador</p>
        </div>

        {/* Mostramos errores si los hay */}
        {error && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Usuario</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 shadow-lg ${isLoading ? 'bg-sky-800 cursor-not-allowed' : 'bg-sky-600 hover:bg-sky-500 shadow-sky-900/20'}`}
          >
            {isLoading ? 'Conectando...' : 'Iniciar Sesión'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default App