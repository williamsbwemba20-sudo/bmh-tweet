export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-600">
            BMH TWEET
          </h1>
          <p className="mt-3 text-gray-500">
            Connect. Share. Express. Inspire.
          </p>
        </div>

        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          Bienvenue !
        </h2>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Adresse e-mail
            </label>
            <input
              type="email"
              placeholder="Entrez votre adresse e-mail"
              className="w-full rounded-xl border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="Entrez votre mot de passe"
              className="w-full rounded-xl border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
              required
            />
          </div>

          <div className="text-right">
            <a href="/forgot-password" className="text-sm font-semibold text-blue-600">
              Mot de passe oublié ?
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-700"
          >
            Se connecter
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-sm text-gray-400">OU</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <a
          href="/register"
          className="block w-full rounded-xl border-2 border-blue-600 py-3 text-center font-bold text-blue-600 transition hover:bg-blue-50"
        >
          Créer un compte
        </a>

        <p className="mt-8 text-center text-xs text-gray-400">
          © 2026 BMH TWEET. Tous droits réservés.
        </p>
      </div>
    </main>
  );
}
