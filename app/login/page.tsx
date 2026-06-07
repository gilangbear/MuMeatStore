export default function LoginPage() {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="bg-slate-900 p-8 rounded-2xl w-96">
  
          <h1 className="text-3xl font-bold mb-6">
            Login MuMeat
          </h1>
  
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-3 rounded text-black"
          />
  
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 rounded text-black"
          />
  
          <button className="w-full bg-green-600 py-3 rounded-xl">
            Masuk
          </button>
  
        </div>
      </main>
    );
  }