export default function SiteFooter() {
  return (
    <footer className="border-t border-border px-[6vw] py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="label">© {new Date().getFullYear()} Korede Isele</p>
        <p className="label">Backend systems & digital products</p>
      </div>
    </footer>
  );
}
