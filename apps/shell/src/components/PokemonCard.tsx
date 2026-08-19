type PokemonCardProps = {
  name: string;
  image: string;
  onSelect: () => void;
};

export function PokemonCard({ name, image, onSelect }: PokemonCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <img
        src={image}
        alt={name}
        className="h-28 w-28 object-contain transition duration-200 group-hover:scale-105"
      />
      <span className="mt-3 text-sm font-semibold capitalize text-slate-800 dark:text-slate-100">
        {name}
      </span>
    </button>
  );
}
