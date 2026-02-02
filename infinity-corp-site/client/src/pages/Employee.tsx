import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Lock, AlertCircle } from 'lucide-react';

/**
 * Employee Portal - Infinity Corporation
 * Design Philosophy: Modernism Corporativo Minimalista
 * - Highly technological and serious aesthetic
 * - Neutral security messages
 * - Subtle atmosphere of surveillance
 * - No login credentials work (intentional)
 */

export default function Employee() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('Credenciais inválidas. Acesso negado.');
    setAttemptCount(prev => prev + 1);
    setUsername('');
    setPassword('');
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="container py-24">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-4">Acesso Concedido</h1>
              <p className="text-muted-foreground">Você foi autenticado com sucesso.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 pt-20 flex items-center justify-center">
        <div className="container py-24 md:py-32">
          <div className="max-w-md mx-auto">
            {/* Portal Header */}
            <div className="mb-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center border border-border">
                  <Lock className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-2">Portal de Funcionários</h1>
              <p className="text-muted-foreground">Acesso Seguro da Infinity Corporation</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-semibold mb-2">
                  ID de Funcionário
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Digite seu ID de funcionário"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50 transition-all duration-300"
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold mb-2">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/50 transition-all duration-300"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 bg-secondary border border-foreground/20 rounded-lg flex gap-3 items-start">
                  <AlertCircle className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">{error}</p>
                </div>
              )}

              {/* Attempt Counter */}
              {attemptCount > 0 && (
                <div className="p-3 bg-secondary rounded-lg text-xs text-muted-foreground text-center">
                  Tentativas falhadas: {attemptCount}. Todas as tentativas são registradas.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-4 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-muted-foreground transition-colors duration-300"
              >
                Autenticar
              </button>
            </form>

            {/* Security Notice */}
            <div className="mt-12 p-6 bg-secondary rounded-lg border border-border">
              <h3 className="font-semibold text-sm mb-3 uppercase tracking-wider">Aviso de Segurança</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-foreground">•</span>
                  <span>Todas as tentativas de login são monitoradas e registradas.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-foreground">•</span>
                  <span>Tentativas de acesso não autorizado serão registradas.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-foreground">•</span>
                  <span>Este portal é restrito apenas a pessoal autorizado.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-foreground">•</span>
                  <span>A atividade da sessão é continuamente monitorada para fins de segurança.</span>
                </li>
              </ul>
            </div>

            {/* Footer Notice */}
            <div className="mt-8 text-center text-xs text-muted-foreground">
              <p>Portal de Funcionários da Infinity Corporation v2.1.4</p>
              <p className="mt-2">Status: <span className="text-foreground font-semibold">Operacional</span></p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
