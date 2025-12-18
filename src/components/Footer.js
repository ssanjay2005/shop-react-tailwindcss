export default function Footer({ hide = false }) {
  if (hide) return null;

  return (
    <footer className="bottom-0 left-0 w-full bg-black text-gray-400 text-sm py-3 text-center z-50">
      © Shop.com
    </footer>
  );
}
