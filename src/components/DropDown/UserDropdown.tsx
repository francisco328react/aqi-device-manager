import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth/useAuth";

export function UserDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const { logout } = useAuth();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      {/* Botão (nome + foto) */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-x-2 rounded-md bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-200 transition cursor-pointer"
      >
        <span className="font-medium">Francisco</span>

        <img
          src="https://ui-avatars.com/api/?name=F+S"
          alt="Avatar"
          className="w-8 h-8 rounded-full"
        />

        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="size-5 text-gray-500"
        >
          <path
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-gray-800 shadow-lg outline outline-1 outline-white/10 z-50">
          <div className="py-1">
            <button className="block w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer">
              Configurações da Conta
            </button>

            <button className="block w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer">
              Suporte
            </button>

            <button className="block w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer">
              Licença
            </button>

            <button
              onClick={logout}
              className="block w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer"
            >
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
