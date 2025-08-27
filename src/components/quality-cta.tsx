export function QualityCta() {
  return (
    <section id="features" className="py-12 sm:py-24 bg-muted/50">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Experience Aura Audio Quality
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Our commitment to excellence is in every detail. We use only the highest quality materials to deliver an unparalleled audio experience.
        </p>
        <div className="mt-10 flex justify-center">
          <div className="group relative">
            <div className="h-48 w-48 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl font-headline transition-transform duration-500 ease-in-out group-hover:scale-125">
              100% Quality
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping-slow -z-10"></div>
             <div className="absolute inset-[-1rem] rounded-full border border-primary/50 animate-ping-slow-delay -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
