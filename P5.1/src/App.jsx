import React from 'react';
import Navbar from './components/Navbar';
import Button from './components/Button';
import UserCard from './components/UserCard';
import LoginForm from './components/LoginForm';

function App() {
  const users = [
    {
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      role: 'Diseñadora de Producto',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      name: 'Michael Chen',
      email: 'michael.chen@example.com',
      role: 'Desarrollador Frontend',
      avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />

      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">

        {/* Buttons Section */}
        <section>
          <div className="border-l-4 border-blue-600 pl-4 mb-8">
            <h3 className="text-2xl font-bold text-gray-900">1. Botones Reutilizables</h3>
            <p className="mt-1 text-gray-500">Diferentes variantes con estados hover, focus y disabled.</p>
          </div>
          <div className="flex flex-wrap gap-4 items-center p-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <Button variant="primary">Acción Principal</Button>
            <Button variant="secondary">Acción Secundaria</Button>
            <Button variant="danger">Eliminar Elemento</Button>
            <div className="h-8 w-px bg-gray-300 mx-2"></div>
            <Button variant="primary" disabled>Primario Desactivado</Button>
            <Button variant="secondary" disabled>Secundario Desactivado</Button>
          </div>
        </section>

        {/* User Cards Section */}
        <section>
          <div className="border-l-4 border-purple-600 pl-4 mb-8">
            <h3 className="text-2xl font-bold text-gray-900">2. Tarjetas de Usuario</h3>
            <p className="mt-1 text-gray-500">Diseño de tarjeta responsive con detalles de usuario y estilo consistente.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {users.map((user, index) => (
              <UserCard key={index} user={user} />
            ))}
          </div>
        </section>

        {/* Login Form Section */}
        <section>
          <div className="border-l-4 border-green-600 pl-4 mb-8">
            <h3 className="text-2xl font-bold text-gray-900">3. Formulario de Login</h3>
            <p className="mt-1 text-gray-500">Formulario completo con estados de input, estilos de validación y espaciado.</p>
          </div>
          <div className="flex justify-center bg-gray-100 p-8 rounded-xl">
            <LoginForm />
          </div>
        </section>

      </main>

      <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
        <p>© 2024 Práctica DashUI. Creado con React y Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
