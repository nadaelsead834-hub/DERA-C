import { NavLink } from "react-router-dom";

const links = [
  { name: "Burger", to: "/food/burger" },
  { name: "Pizza", to: "/food/pizza" },
  { name: "Salad", to: "/food/salad" },
  { name: "Drinks", to: "/food/drinks" },
];

export default function FoodSidebar() {
  return (
    <aside className="w-full md:w-56 shrink-0 bg-white border border-slate-200 rounded-lg p-4 h-fit">
      <h2 className="font-bold text-slate-900 mb-3">Food Menu</h2>
      <ul className="flex md:flex-col gap-2">
        {links.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded text-sm font-medium ${
                  isActive
                    ? "bg-amber-500 text-white"
                    : "text-slate-700 hover:bg-amber-50"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}