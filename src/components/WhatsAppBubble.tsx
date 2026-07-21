"use client";

import { motion } from "framer-motion";

export default function WhatsAppBubble() {
  const message = "Hola, quiero información sobre los planes del gimnasio.";
  const encodedText = encodeURIComponent(message);
  const waUrl = `https://wa.me/541112345678?text=${encodedText}`;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 1.5,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative group flex items-center justify-center h-14 w-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-colors cursor-pointer"
        aria-label="Contactar por WhatsApp"
      >
        {/* Glowing Rings Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping -z-10" />

        {/* WhatsApp Icon SVG */}
        <svg
          className="h-7 w-7 fill-white"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.233-1.372a9.948 9.948 0 0 0 4.777 1.22h.005c5.505 0 9.99-4.478 9.99-9.986 0-2.67-1.037-5.178-2.924-7.065A9.923 9.923 0 0 0 12.012 2zm4.957 14.135c-.273.767-1.562 1.405-2.125 1.502-.47.082-1.09.117-1.727-.087a10.005 10.005 0 0 1-4.348-2.613 10.222 10.222 0 0 1-2.315-3.636c-.427-.714-.423-1.486.03-1.95.223-.228.497-.58.746-.87.093-.107.182-.21.265-.302.08-.09.167-.186.237-.272.158-.2.23-.42.128-.654-.087-.198-.756-1.822-1.03-2.483-.267-.643-.564-.543-.772-.543-.198-.002-.429-.003-.66-.003-.23 0-.606.087-.923.433-.317.347-1.218 1.192-1.218 2.907 0 1.714 1.25 3.372 1.42 3.602.174.23 2.454 3.747 5.94 5.253.83.358 1.478.57 1.984.73.834.266 1.593.228 2.194.138.67-.1 2.062-.843 2.35-1.658.288-.815.288-1.517.202-1.658-.086-.14-.317-.222-.66-.393-.343-.17-2.03-.997-2.345-1.112-.317-.115-.548-.17-.778.17-.23.34-.89 1.112-1.09 1.34-.202.227-.403.255-.746.085-.343-.17-1.45-.533-2.76-1.702-1.02-.91-1.706-2.03-1.906-2.373-.2-.342-.02-.527.15-.698.154-.153.344-.403.517-.604.172-.2.23-.34.343-.567.113-.227.057-.425-.028-.595-.085-.17-.778-1.874-1.066-2.569-.28-.673-.56-.582-.777-.59-.195-.008-.419-.01-.643-.01-.708 0-1.302.263-1.743.7-.492.487-1.265 1.564-1.265 3.35s1.302 3.514 1.486 3.762c.185.248 2.563 3.912 6.208 5.488.868.375 1.545.6 2.072.766.71.226 1.357.194 1.867.118.57-.085 1.758-.72 2.003-1.41.246-.69.246-1.282.172-1.41-.074-.128-.27-.206-.615-.376z" />
        </svg>

        {/* Hover Tooltip */}
        <span className="absolute right-16 scale-0 origin-right transition-transform group-hover:scale-100 bg-[#121212] border border-white/10 text-white text-xs font-bold py-2 px-4 rounded-sm whitespace-nowrap shadow-lg">
          ¡Chatea con nosotros!
        </span>
      </motion.a>
    </div>
  );
}
