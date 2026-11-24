export default function Hero({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-linear-to-r from-primary-600 to-primary-700 text-white py-12 md:py-24">
      <div className="container mx-auto px-4">{children}</div>
    </div>
  );
}
