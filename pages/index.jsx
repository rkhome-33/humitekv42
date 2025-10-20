import React, { useMemo, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Phone, ShieldCheck, Clock, CheckCircle2, Droplets, Wrench, Ruler, MapPin, ArrowRight, FileText, Check } from "lucide-react";

const SEO_TITLE = "HUMITEK | Recherche de fuites & infiltrations à Bordeaux – Diagnostic humidité";
const SEO_DESC  = "Recherche de fuites non destructive, diagnostic infiltrations et humidité à Bordeaux, Gironde & Nouvelle-Aquitaine.";
const SEO_KW    = "recherche de fuite Bordeaux, diagnostic humidité, infiltration d’eau, expert bâtiment";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Pill = ({ icon: Icon, children }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
    {Icon && <Icon className="h-4 w-4" aria-hidden />}
    <span>{children}</span>
  </div>
);

export default function Home() {
  const trustBullets = useMemo(() => [
    { icon: CheckCircle2, label: "Experts en pathologies du bâtiment" },
    { icon: Clock, label: "Intervention rapide" },
    { icon: MapPin, label: "Bordeaux · Nouvelle-Aquitaine" },
  ], []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Head>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESC} />
        <meta name="keywords" content={SEO_KW} />
      </Head>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image src="/logo_humitek.png" alt="HUMITEK" fill className="object-contain" priority />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">HUMITEK</div>
              <div className="text-xs text-slate-500">Maîtriser l’humidité</div>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#services" className="hover:text-sky-700">Services</a>
            <Link className="hover:text-sky-700" href="/a-propos">À propos</Link>
            <a href="#contact" className="hover:text-sky-700">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="tel:+33659610285" className="hidden rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100 sm:inline-flex items-center gap-2">
              <Phone className="h-4 w-4"/> 06 59 61 02 85
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700">
              Devis <ArrowRight className="h-4 w-4"/>
            </a>
          </div>
        </Container>
      </header>

      <section className="relative border-b border-slate-200 bg-white">
        <div className="absolute inset-0">
          <Image src="/hero-patchwork.svg" alt="Patchwork humidité" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-sky-900/10" />
        </div>
        <Container className="relative py-16">
          <Pill icon={ShieldCheck}>Maîtriser l’humidité</Pill>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Recherche de fuites , Recherche d&apos;infiltrations, Diagnostic Humidité
          </h1>
        </Container>
      </section>
    </div>
  );
}
