import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" className="container mx-auto flex max-w-7xl flex-1 flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-display text-4xl leading-tight text-[#0F3A7D] sm:text-5xl">
          Página não encontrada
        </h1>
        <Button asChild className="bg-[#0F3A7D] px-6 py-6 text-base font-semibold text-white hover:bg-[#0a2a5c]">
          <Link href="/">Ir para o início</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
