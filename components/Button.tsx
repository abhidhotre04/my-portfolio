type Props = {
  children: React.ReactNode;
};

export default function Button({ children }: Props) {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full font-semibold">
      {children}
    </button>
  );
}