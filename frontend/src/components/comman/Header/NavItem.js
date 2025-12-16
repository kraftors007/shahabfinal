// export default function NavItem({ label, icon, onClick }) {
//   return (
//     <button onClick={onClick} className="flex items-center space-x-1 px-3 py-2 rounded-full  text-gray-600 text-sm hover:bg-blue-300 hover:border-blue-300 hover:border  hover:text-white">
//       {icon && <span>{icon}</span>}
//       {label && <span>{label}</span>}
//     </button>
//   );
// }

export default function NavItem({ label, icon, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-1 px-3 py-2 rounded-full text-sm ${className} ${
        !className ? "text-gray-600 hover:bg-gray-100 hover:border-gray-100 cursor-pointer hover:border" : ""
      }`}
    >
      {icon && <span>{icon}</span>}
      {label && <span>{label}</span>}
    </button>
  );
}

