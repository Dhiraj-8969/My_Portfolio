import ThemeToggle from "../components/ThemeToggle"
import {StarBackground} from "../components/StarBackground"

const NotFound = () => {
  return (
    <>
    <ThemeToggle/>
    <StarBackground/>
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
  <main className="text-center">
    {/* Big 404 */}
    <h1
      id="title"
      aria-label="404 Error"
      className="glitch text-[20vw] sm:text-[15vw] md:text-[12vw] font-extrabold tracking-widest text-primary"
      data-text="404"
    >
      404
    </h1>

    {/* Not Found Text */}
    <h2
      className="text-primary glitch text-[8vw] sm:text-[6vw] font-bold uppercase tracking-[0.35em]"
      data-text="NOT FOUND"
    >
      NOT FOUND
    </h2>

    {/* Message */}
    <p className="mt-6 opacity-70 text-lg text-muted-foreground max-w-lg mx-auto">
      The page you’re looking for doesn’t exist or may have been moved.
    </p>

    {/* CTA Button */}
    <a
      href="/"
      className="cosmic-button inline-block mt-6 px-8 py-3 rounded-2xl border border-white/20 hover:border-white/40 transition"
    >
      Back to Home
    </a>
  </main>
</div>

    </>
  )
}

export default NotFound