export default function ClientsPage() {
  return (
    <section className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Clients</h1>
        <p className="text-sm text-muted-foreground">People and companies connected to leads and projects.</p>
      </div>
      <div className="rounded-lg border border-border bg-white p-4 text-sm text-muted-foreground">
        Client table will render here.
      </div>
    </section>
  );
}
