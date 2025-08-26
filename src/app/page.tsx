export default function Home() {
  return (
    <div className="flex items-center justify-center w-screen h-screen bg-gray-100">
      <main className="grid grid-cols-2 bg-white rounded-2xl shadow-xl w-[850px] h-[520px] overflow-hidden">
        
        {/* Columna izquierda con cuadro sobrepuesto e imagen */}
        <section className="relative flex items-center justify-center bg-gray-50">
          {/* cuadro gris que cubre toda la imagen como fondo */}
          <div className="absolute inset-y-3 left-3 right-16 bg-gray-100 rounded-2xl"></div> {/* Ajuste de inset para el ancho */}
          
          {/* imagen encima del cuadro gris */}
          <img 
            src="/machine.png" 
            alt="machine" 
            className="w-[1000px] h-auto absolute left-[-6px]" // Mantenemos los valores de la imagen para que sobresalga
          />
        </section>

        {/* Columna derecha con el formulario visual */}
        <section className="flex flex-col justify-center px-12">
          <header className="flex justify-end text-sm text-gray-500 mb-6">
            Don't have an account?{" "}
            <strong className="ml-1 text-black font-bold cursor-pointer">Sign up</strong>
          </header>

          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Sign in</h1>

          <p className="text-sm text-gray-600 mb-4">Sign in with Open account</p>

          <section className="flex gap-4 mb-6">
            <article className="flex items-center justify-center gap-2 border rounded-md px-4 py-2 w-1/2 text-sm font-medium text-gray-700 cursor-pointer">
              <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
              Google
            </article>
            <article className="flex items-center justify-center gap-2 border rounded-md px-4 py-2 w-1/2 text-sm font-medium text-gray-700 cursor-pointer">
              <img src="apple-logo-svgrepo-com.svg" alt="Apple" className="w-5 h-5" />
              Apple ID
            </article>
          </section>

          <hr className="border-gray-200 mb-6" />

          <p className="text-sm text-gray-500 mb-6">Or continue with email address</p>

          <input 
            type="email" 
            placeholder="example@mail.com" 
            className="w-full border rounded-md px-4 py-2 mb-4 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input 
            type="password" 
            placeholder="•••••••••••••" 
            className="w-full border rounded-md px-4 py-2 mb-6 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <footer className="w-full bg-blue-600 text-white rounded-2xl py-3 font-semibold text-center hover:bg-blue-700 transition">
            Start trading
          </footer>
        </section>  
      </main>
    </div>
  );
}