import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-amber-50 to-yellow-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-yellow-200 text-center max-w-md transition-all hover:scale-105 duration-300">
        {/* Ornamen lingkaran kuning estetis */}
        <div className="w-16 h-16 bg-yellow-400 rounded-full mx-auto mb-4 flex items-center justify-center shadow-md animate-bounce">
          <span className="text-2xl"></span>
        </div>
        
        <h1 className="text-3xl font-extrabold text-amber-900 tracking-tight">
          Halo, Ini Project Vercel Saya!
        </h1>
        
        <p className="mt-4 text-amber-700 font-medium bg-yellow-100/60 py-2 px-4 rounded-lg inline-block">
          Berhasil di-deploy lewat Git.
        </p>
      </div>
    </main>
  );
}

