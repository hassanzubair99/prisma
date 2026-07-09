export function Navbar() {
  const navItems = ["Our story", "Collective", "Workshops", "Programs", "Inquiries"];

  return (
    <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-black rounded-full px-6 py-3 flex gap-8 items-center border border-white/10">
      {navItems.map((item) => (
        <a
          key={item}
          href="#"
          className="text-[12px] md:text-sm font-medium transition-colors"
          style={{ color: "rgba(225, 224, 204, 0.8)" }}
        >
          {item}
        </a>
      ))}
    </nav>
  );
}
