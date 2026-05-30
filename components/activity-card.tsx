export default function ActivityCard() {
  const boxes = Array.from({ length: 28 });

  return (
    <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
      <h3 className="text-xl font-semibold mb-6">
        Weekly Activity
      </h3>

      <div className="grid grid-cols-7 gap-2">
        {boxes.map((_, index) => (
          <div
            key={index}
            className="w-8 h-8 rounded bg-purple-500/30"
          />
        ))}
      </div>
    </section>
  );
}